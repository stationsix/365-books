#!/usr/bin/env node
// Quality check, mechanical part (Phase 1 of docs/specs/shelf-contributor-spec.md).
//
// Reads one or more book files and reports the things a script can count
// reliably: quotes across the whole file, length, sources, dashes, leftover
// placeholders, and runs of 8 or more words shared with a source text. It
// also flags passages a person or scorer has to judge (possible author
// definitions, chapter tours, reproduced toolkits).
//
// It does not score a book. The blind scorer in planning/quality/scorer.md
// runs this first, then scores against planning/quality/rubric.md.
//
// Uses only Node's built-in modules, so it needs no `npm install`.
//
// Usage:
//   node scripts/quality-check.mjs <slug or path> [more ...]
//   node scripts/quality-check.mjs <slug> --compare excerpt.txt [--compare notes.txt]
//   node scripts/quality-check.mjs --all            one line per book
//   node scripts/quality-check.mjs <slug> --json    machine-readable result
//
// Exit code 1 if any book FAILs a gate, 0 otherwise (warnings don't fail).

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BOOKS_DIR = path.join(ROOT, 'src/content/books');

// Rules from planning/summary-template.md. Change them there first.
const RULES = {
  maxQuotes: 2,
  maxQuoteWords: 24, // "under 25 words"
  quoteMinWords: 5, // a quoted span this long that isn't a title counts as a quote
  runWords: 8, // an unmarked run of 8+ words matching a source must be quoted
  nearWords: 6, // a 6- or 7-word match is a near-match for the scorer to judge
  readingMin: 1200,
  readingMax: 1500,
  bookDescribingMax: 900,
  conceptsMin: 5,
  conceptsMax: 7,
};

// Sections that count as reading text (prompts, related books, the disclosure
// and the list section are excluded, as in the verification notes).
const READING_SECTIONS = [
  'At a glance',
  'The big idea',
  'Key concepts',
  'The AI-era lens',
  'Critiques and caveats',
  'Read it or skip it',
];

// Paid summary services: never a source (template, "Sources").
const PAID_SUMMARY_HOSTS = [
  'supersummary.com', 'shortform.com', 'getabstract.com', 'blinkist.com',
  'readingraphics.com', 'bookey.app', 'headway.app', 'get-headway.com',
  'instaread.co', 'fourminutebooks.com', 'sobrief.com', 'summaries.com',
  'bookrags.com', 'litcharts.com', 'mindtools.com',
];
// Sites whose summaries are partly paywalled: the scorer checks the page.
const MAYBE_PAID_HOSTS = ['sparknotes.com', 'gradesaver.com', 'cliffsnotes.com', 'enotes.com'];
// Sites that host or index unauthorized full copies: never a source.
const FULL_COPY_HOSTS = [
  'scribd.com', 'everand.com', 'slideshare.net', 'issuu.com', 'perlego.com', 'archive.org',
  'pdfdrive.com', 'dokumen.pub', 'epdf.pub', 'vdoc.pub', 'ebin.pub',
  'pdfcoffee.com', 'studocu.com', 'coursehero.com', 'yumpu.com', 'z-lib',
  'libgen', 'annas-archive',
];
// Public-domain books may cite archive.org and similar for the full text.
const PUBLIC_DOMAIN_OK = ['archive.org', 'gutenberg.org'];

const STOCK_PHRASES = [
  'delve', 'tapestry', 'fast-paced world', "in today's", 'game-changer',
  'game changer', "it's worth noting", 'it is worth noting', 'ever-evolving',
  'navigate the complexities', 'unlock the power', 'a testament to',
  'pivotal role', 'paradigm shift', 'at the end of the day', 'in a world where',
  'more than ever', 'treasure trove', 'nuanced understanding',
];

// Contrast reframes ("X, not Y", "not X but Y", "it isn't X, it's Y"): Joe's word, 2026-12-16,
// these read as AI speak. State what the thing is instead. Quoted text is skipped.
const CONTRAST_PATTERNS = [
  /\b\w+(?: \w+){0,4}, not (?:a |an |the |just |only |merely |by |as |in |on |for |to |about )?\w+/gi,
  /\bnot (?:just |only |merely |simply |because |about )?[^.;:!?\n,]{1,50},? but (?:also |because |about )?\w+/gi,
  /\b(?:is|are|was|were|does|do)(?:n't| not) (?:just |only |merely |really |simply |about )?[^.;:!?\n]{1,70}[.;:] (?:it|they|this|that|he|she)(?:'s| is| are| was| were)\b/gi,
];
const contrastHits = (text) => {
  const t = text.replace(/"[^"\n]*"/g, ' ');
  return CONTRAST_PATTERNS.flatMap((re) => [...t.matchAll(re)].map((m) => m[0]));
};

// ---------- parsing ----------

function readBook(file) {
  const raw = fs.readFileSync(file, 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: no front matter`);
  const [, fm, body] = m;
  const field = (k) => {
    const mm = fm.match(new RegExp(`^${k}:\\s*"?(.*?)"?\\s*$`, 'm'));
    return mm ? mm[1] : '';
  };
  const sources = [];
  const sm = fm.match(/^sources:\n((?:\s+-.*\n?)+)/m);
  if (sm) for (const line of sm[1].split('\n')) {
    const u = line.match(/-\s*"?([^"\s]+)"?/);
    if (u) sources.push(u[1]);
  }
  const sections = {};
  let current = null;
  for (const line of body.split('\n')) {
    const h = line.match(/^## (.+?)\s*$/);
    if (h) { current = h[1]; sections[current] = []; continue; }
    if (current) sections[current].push(line);
  }
  for (const k of Object.keys(sections)) sections[k] = sections[k].join('\n');
  return {
    file, slug: path.basename(file, '.md'), raw, body, sections, sources,
    title: field('title'), subtitle: field('subtitle'), author: field('author'),
    free_online: /^free_online:\s*true/m.test(fm), license: field('license'),
    year: Number(field('year')) || null,
  };
}

const stripCode = (s) => s.replace(/```[\s\S]*?```/g, ' ');
const stripMd = (s) => s
  .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
  .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
  .replace(/^#{1,6} .*$/gm, ' ')
  .replace(/^\|.*\|$/gm, ' ')
  .replace(/[*_`>#|]/g, ' ');
const words = (s) => (s.match(/[A-Za-z0-9][A-Za-z0-9'’.,%$-]*/g) || []);
const wc = (s) => words(stripMd(stripCode(s))).length;
const norm = (s) => s.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, ' ').trim();

let allTitles = null;
function libraryTitles() {
  if (allTitles) return allTitles;
  allTitles = new Set();
  for (const f of fs.readdirSync(BOOKS_DIR)) {
    if (!f.endsWith('.md')) continue;
    const t = fs.readFileSync(path.join(BOOKS_DIR, f), 'utf8').match(/^title:\s*"(.*)"/m);
    if (t) allTitles.add(norm(t[1]));
  }
  return allTitles;
}

// Every double-quoted span in the body, prompts included.
function quotedSpans(body) {
  const spans = [];
  const re = /"([^"\n]{1,400})"|“([^”\n]{1,400})”/g;
  let m;
  while ((m = re.exec(body))) {
    const text = (m[1] ?? m[2]).trim();
    spans.push({ text, index: m.index, words: words(text).length });
  }
  return spans;
}

function bookDescribingText(b) {
  const big = b.sections['The big idea'] || '';
  const concepts = (b.sections['Key concepts'] || '')
    .split('\n').filter((l) => !/^\*Why it /.test(l.trim())).join('\n');
  return `${big}\n${concepts}`;
}

// Bracketed placeholders from the template's file skeleton, e.g. [Book title], [n].
let placeholders = null;
function templatePlaceholders() {
  if (placeholders) return placeholders;
  const t = fs.readFileSync(path.join(ROOT, 'planning/summary-template.md'), 'utf8');
  const skeleton = t.slice(t.indexOf('## File skeleton'));
  placeholders = new Set((skeleton.match(/\[[^\]\n]{1,80}\]/g) || []).filter((p) => !/^\[paste/i.test(p)));
  return placeholders;
}

// ---------- checks ----------

function check(b, compareTexts) {
  const fails = [];
  const warns = [];
  const notes = {};

  // Titles: this book, its subtitle, every Library title, and every *italic* title in the file.
  const titles = new Set(libraryTitles());
  titles.add(norm(b.title));
  if (b.subtitle) titles.add(norm(b.subtitle));
  for (const m of b.body.matchAll(/\*([^*\n]{3,120})\*/g)) titles.add(norm(m[1]));
  const isTitle = (t) => {
    // A span in title case is the name of a work (an article, a talk, a chapter), not a quote.
    const long = words(t).filter((w) => w.replace(/[^A-Za-z]/g, '').length > 3);
    if (long.length >= 2 && long.filter((w) => /^[A-Z]/.test(w)).length / long.length >= 0.75) return true;
    const n = norm(t);
    if (!n) return true;
    for (const tt of titles) if (tt && (n === tt || n === `the ${tt}` || tt.startsWith(n) && n.split(' ').length >= 3)) return true;
    return false;
  };

  // Quotes across the whole file, prompts included.
  const spans = quotedSpans(b.body);
  // The same quote repeated (say, in a concept and again in a prompt) counts once.
  const seen = new Set();
  const quotes = spans.filter((s) => s.words >= RULES.quoteMinWords && !isTitle(s.text))
    .filter((s) => { const k = norm(s.text); if (seen.has(k)) return false; seen.add(k); return true; });
  const terms = spans.filter((s) => s.words < RULES.quoteMinWords && !isTitle(s.text));
  notes.quotes = quotes.length;
  notes.quoteList = quotes.map((q) => `${q.words}w: "${q.text}"`);
  notes.termList = [...new Set(terms.map((t) => t.text))];
  if (quotes.length > RULES.maxQuotes) {
    fails.push(`${quotes.length} quoted spans of ${RULES.quoteMinWords}+ words that aren't titles (cap ${RULES.maxQuotes}, prompts included). If some are the reader's own example wording, not the author's, the scorer confirms that and overrides; otherwise cut or paraphrase.`);
  }
  for (const q of quotes) if (q.words > RULES.maxQuoteWords) fails.push(`Quote of ${q.words} words (must be under 25): "${q.text.slice(0, 80)}..."`);

  // Length.
  const reading = READING_SECTIONS.reduce((n, s) => n + wc(b.sections[s] || ''), 0);
  const describing = wc(bookDescribingText(b));
  notes.readingWords = reading;
  notes.bookDescribingWords = describing;
  if (reading > RULES.readingMax) warns.push(`Reading text ${reading} words (template: about ${RULES.readingMin} to ${RULES.readingMax}). No filler line: trim before adding anything.`);
  if (reading < RULES.readingMin - 100) warns.push(`Reading text ${reading} words, short of about ${RULES.readingMin}. Check depth.`);
  if (describing > RULES.bookDescribingMax) warns.push(`Book-describing text ${describing} words (template: about ${RULES.bookDescribingMax}). More of the book's own content means more copyright exposure.`);

  // Concepts.
  const concepts = (b.sections['Key concepts'] || '').match(/^### \d+\./gm) || [];
  notes.concepts = concepts.length;
  if (concepts.length < RULES.conceptsMin || concepts.length > RULES.conceptsMax) fails.push(`${concepts.length} key concepts (need ${RULES.conceptsMin} to ${RULES.conceptsMax}).`);

  // Sources.
  const host = (u) => { try { return new URL(u).hostname.replace(/^www\./, ''); } catch { return u; } };
  const publicDomain = b.free_online || /public domain/i.test(b.license) || (b.year && b.year < 1931);
  notes.sources = b.sources.length;
  for (const u of b.sources) {
    const h = host(u);
    const hit = (list) => list.find((d) => (d.includes('.') ? h === d || h.endsWith(`.${d}`) : h.includes(d)));
    if (hit(PAID_SUMMARY_HOSTS)) fails.push(`Paid summary service in sources: ${h}. Replace with a source you read (author, publisher, interviews, reviews).`);
    else if (hit(MAYBE_PAID_HOSTS)) warns.push(`Possible paid summary in sources: ${h}. Check the page isn't a paid book summary.`);
    const copy = h === 'web.archive.org' ? null : hit(FULL_COPY_HOSTS); // Wayback snapshots of articles are fine
    if (copy && !(publicDomain && PUBLIC_DOMAIN_OK.some((d) => h.endsWith(d)))) fails.push(`Full-copy host in sources: ${h}. Never use a site that hosts an unauthorized copy.`);
    if (/\.pdf(\?|#|$)/i.test(u)) warns.push(`PDF link in sources: ${u}. Check it is the publisher's or author's own file.`);
  }
  if (b.sources.length < 2) warns.push(`Only ${b.sources.length} source listed.`);

  // House style.
  const dashes = (b.body.match(/[\u2014\u2013]/g) || []).length;
  if (dashes) fails.push(`${dashes} em or en dash(es). Use commas, colons or parentheses.`);
  const curly = (b.body.match(/[“”‘]/g) || []).length;
  if (curly) warns.push(`${curly} curly quote mark(s); the files use straight quotes.`);
  const prose = stripCode(b.body);
  const placeholder = (prose.match(/\[[^\]\n]{1,80}\](?!\()/g) || []).filter((p) => templatePlaceholders().has(p));
  if (placeholder.length) fails.push(`Leftover template placeholder(s): ${[...new Set(placeholder)].slice(0, 5).join(', ')}`);
  const low = b.body.toLowerCase();
  const stock = STOCK_PHRASES.filter((p) => low.includes(p));
  if (stock.length) warns.push(`Stock phrasing to check: ${stock.join(', ')}.`);
  const glance = ((b.sections['At a glance'] || '').match(/\*\*([\s\S]+?)\*\*/) || [])[1] || '';
  const glanceHits = contrastHits(glance);
  if (glanceHits.length) warns.push(`Opening line uses a contrast reframe ("${glanceHits[0]}"). Say what the book argues in plain words; no "X, not Y".`);
  const contrast = contrastHits(stripCode(b.body.split(/\n## How this summary was made/)[0]));
  notes.contrastReframes = contrast;
  if (contrast.length) warns.push(`${contrast.length} contrast reframe(s) ("X, not Y", "not X but Y", "isn't X, it's Y"): ${contrast.slice(0, 4).map((c) => `"${c}"`).join('; ')}${contrast.length > 4 ? '; ...' : ''}. Rewrite each as a plain statement.`);

  // Judgment flags for the scorer (wording and structure).
  const readingProse = stripCode(READING_SECTIONS.map((s) => b.sections[s] || '').join('\n'));
  // Blank out quotes but keep their closing punctuation, so sentences still split after them.
  const sentences = stripMd(bookDescribingText(b)).replace(/"([^"\n]*)"/g, (m, t) => (/[.!?],?$/.test(t) ? '"...".' : '"..."')).replace(/\s+/g, ' ')
    .split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter((x) => words(x).length >= 4);
  const defLike = sentences.filter((s) => /\b(defines?|defined as|definition of|calls? (it|this|them)|which (he|she|they) calls?|in (his|her|their) words)\b/i.test(s));
  notes.definitionFlags = defLike.map((s) => s.trim().slice(0, 160));
  if (defLike.length) warns.push(`${defLike.length} sentence(s) that define a term: check each against the book's own definition (an unmarked author definition fails Original wording).`);
  const chapterRefs = (readingProse.match(/\bchapters?\b|\bpart (one|two|three|four|five|i{1,3}|iv|v|[1-5])\b/gi) || []).length;
  notes.chapterRefs = chapterRefs;
  if (chapterRefs >= 3) warns.push(`${chapterRefs} chapter or part references: check for a chapter-by-chapter tour.`);
  const describingLines = bookDescribingText(b).split('\n');
  let run = 0; let maxList = 0;
  for (const l of describingLines) { if (/^\s*([-*]|\d+\.)\s+/.test(l)) { run += 1; maxList = Math.max(maxList, run); } else if (l.trim()) run = 0; }
  if (maxList >= 4) warns.push(`A list of ${maxList} items in the book-describing text: check it isn't the book's toolkit reproduced.`);
  const inlineSeries = sentences.filter((s) => (s.match(/,/g) || []).length >= 5 && /\b(steps?|questions?|rules?|principles?|stages?|laws?|habits?|elements?)\b/i.test(s));
  if (inlineSeries.length) warns.push(`${inlineSeries.length} sentence(s) list a numbered framework inline: check the full toolkit isn't reproduced (name it, explain it, quote at most one item).`);

  // Overlap with source texts the scorer saved (publisher pages, quote pages, listed notes).
  if (compareTexts.length) {
    const n = RULES.nearWords;
    const grams = new Set();
    for (const t of compareTexts) {
      const toks = norm(t).split(' ');
      for (let i = 0; i + n <= toks.length; i += 1) grams.add(toks.slice(i, i + n).join(' '));
    }
    // Quoted spans are allowed (they count toward the cap), so blank them out.
    const unquoted = b.body.replace(/"[^"\n]*"|“[^”\n]*”/g, ' QQQ ');
    const runs = [];
    for (const para of unquoted.split(/\n\s*\n/)) {
      const toks = norm(stripMd(para)).split(' ').filter(Boolean);
      let start = -1; let end = -1;
      for (let i = 0; i + n <= toks.length; i += 1) {
        if (grams.has(toks.slice(i, i + n).join(' '))) {
          if (start === -1 || i > end) { if (start !== -1) runs.push(toks.slice(start, end).join(' ')); start = i; }
          end = i + n;
        }
      }
      if (start !== -1) runs.push(toks.slice(start, end).join(' '));
    }
    notes.overlapRuns = runs.filter((r) => r.split(' ').length >= RULES.runWords);
    notes.nearMatches = runs.filter((r) => r.split(' ').length < RULES.runWords);
    for (const r of notes.overlapRuns) fails.push(`Unmarked run of ${r.split(' ').length} words matches a source text: "${r.slice(0, 140)}". Quote it (counts toward the cap) or rewrite it.`);
    for (const r of notes.nearMatches) warns.push(`Near-match of ${r.split(' ').length} words with a source text: "${r}". Rewrite it if it follows the author's own wording.`);
  }

  return { slug: b.slug, title: b.title, result: fails.length ? 'FAIL' : warns.length ? 'WARN' : 'PASS', fails, warns, notes };
}

// ---------- CLI ----------

const args = process.argv.slice(2);
const compareFiles = [];
const targets = [];
let json = false; let all = false;
for (let i = 0; i < args.length; i += 1) {
  if (args[i] === '--compare') compareFiles.push(args[++i]);
  else if (args[i] === '--json') json = true;
  else if (args[i] === '--all') all = true;
  else if (args[i] === '-h' || args[i] === '--help') { console.log(fs.readFileSync(fileURLToPath(import.meta.url), 'utf8').split('\n').slice(1, 21).join('\n')); process.exit(0); }
  else targets.push(args[i]);
}
const resolve = (t) => (fs.existsSync(t) ? t : path.join(BOOKS_DIR, t.endsWith('.md') ? t : `${t}.md`));
const files = all ? fs.readdirSync(BOOKS_DIR).filter((f) => f.endsWith('.md')).sort().map((f) => path.join(BOOKS_DIR, f)) : targets.map(resolve);
if (!files.length) { console.error('Give a slug, a path, or --all. --help for usage.'); process.exit(2); }
const compareTexts = compareFiles.map((f) => fs.readFileSync(f, 'utf8'));

const results = files.map((f) => check(readBook(f), compareTexts));
if (json) console.log(JSON.stringify(results.length === 1 ? results[0] : results, null, 2));
else if (all) {
  for (const r of results) console.log(`${r.result.padEnd(4)}  ${r.slug}  quotes ${r.notes.quotes}, reading ${r.notes.readingWords}, describing ${r.notes.bookDescribingWords}${r.fails.length ? `  | ${r.fails.map((x) => x.split('.')[0]).join('; ')}` : ''}`);
  const count = (k) => results.filter((r) => r.result === k).length;
  console.log(`\n${results.length} books: ${count('PASS')} pass, ${count('WARN')} warn only, ${count('FAIL')} fail a gate.`);
} else {
  for (const r of results) {
    console.log(`\n${r.result}  ${r.title} (${r.slug})`);
    console.log(`  Reading text ${r.notes.readingWords} words; book-describing ${r.notes.bookDescribingWords}; ${r.notes.concepts} concepts; ${r.notes.sources} sources; quotes ${r.notes.quotes}.`);
    for (const q of r.notes.quoteList) console.log(`  quote  ${q}`);
    if (r.notes.termList.length) console.log(`  terms in quotation marks (not counted): ${r.notes.termList.map((t) => `"${t}"`).join(', ')}`);
    for (const f of r.fails) console.log(`  FAIL   ${f}`);
    for (const w of r.warns) console.log(`  WARN   ${w}`);
    for (const d of r.notes.definitionFlags) console.log(`  define ${d}`);
    if (compareTexts.length && !r.notes.overlapRuns.length) console.log(`  Overlap: no unmarked run of ${RULES.runWords}+ words matches the ${compareTexts.length} source text(s).`);
  }
}
process.exit(results.some((r) => r.result === 'FAIL') ? 1 : 0);
