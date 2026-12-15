# Scorer instructions

How a summary is scored against `rubric.md`. The scorer is a separate agent that did not write or verify the book, so its score is an independent read. Joe owns this file; runs propose changes to it in the PR rather than editing it.

## When it runs

- **Every new book in the nightly batch**, after the verification pass and before the PR goes up.
- **Every proposed process change**, by redrafting one gold-set book with the changed process and scoring it against the original (see "Testing a process change").
- **Once a month**, the whole gold set, to catch drift.
- The summary cleanup (`cleanup.md`) uses the same rubric and scorer.

## What the scorer may read

- The summary file itself, `rubric.md`, the "Original words (copyright)" rules in `planning/summary-template.md`, and this file.
- Outside sources it finds and reads itself, including the ones listed in the book's `sources`.
- Not the drafting prompt, the drafter's or verifier's notes, the verification note in `planning/verification/`, the batch PR, or earlier scores of the same book. A scorer that has seen any of them is not blind; start a fresh one.
- Never a paid summary service's paywalled content, and never a site that hosts an unauthorized full copy of an in-copyright book: Scribd and Everand, SlideShare, Issuu, Perlego, archive.org book scans, Studocu, Course Hero and PDF dump sites (the full list is in `scripts/quality-check.mjs`). Searches for popular books turn these up often; skip them. A paid service's free public page may be read to check for borrowed wording, never to borrow it.
- Copyright care applies to the scorer too: it never reproduces long passages of the book, in scratch files or in its report. Compare text is short snippets (a sentence or two each), and the report quotes the book only in short phrases. A scorer told to reconstruct book text gets blocked partway, so it doesn't try.

The scorer never edits the book. It scores, cites and lists fixes.

## Steps

### 1. Run the mechanical check

```bash
node scripts/quality-check.mjs <slug>
```

It needs no install. It counts quotes across the whole file (prompts included), measures reading text and book-describing text, checks sources against the paid-summary and full-copy lists, and flags em dashes, leftover template placeholders, sentences that define a term, chapter references and long lists. Record its result line and every FAIL and WARN.

### 2. Clear or confirm the gates

A FAIL is a gate. The book can't pass while one is open. The scorer may clear a FAIL only when the script miscounted, and must say why in the score note:

- **Quote count:** the script counts every quoted span of 5 or more words that isn't a title. Look up each one. A span is not a book quote if it is a critic's or reviewer's words, the reader's own sample wording inside a prompt, or the name of an article, talk or chapter; name the source of each span cleared. Book quotes still count however short.
- **Paid summary or full-copy source:** never cleared by the scorer. The source comes out of the file in a fix.
- **Overlap run:** cleared only when the shared words are a bare statement of fact from a publisher or catalog page (a name, degree, job title or date), or the book's own term name plus a few common words (for example "the gulf of execution" followed by an ordinary gloss). Say which, and still list a rewrite as a minor fix. A run that follows the author's own explanation or definition is never cleared.
- Any other FAIL (dashes, placeholders, concept count) is never cleared; it goes on the fix list.

A WARN is not a gate, but the scorer looks at each one; a 6- or 7-word near-match with the author's own wording counts as the "borderline" item under Original wording.

### 3. Check the wording against the book's own words

The script can't see the book, so the scorer brings it short snippets to compare against. Page fetches return short extracts, not whole pages, so this check is approximate; the definition searches in item 3 are the stronger test.

1. Collect short snippets that carry the author's own words: lines from the publisher's description or excerpt page, the book's quotes page, the author's own articles or talk transcripts where the book's key terms are explained, and the listed reader-notes or summary pages in `sources` (borrowing a listed source's wording breaks the rule too). If a page can't be fetched, confirm through search results and say so.
2. Save them as plain text in a scratch folder outside the repo, then run:

   ```bash
   node scripts/quality-check.mjs <slug> --compare /tmp/qc/excerpt.txt --compare /tmp/qc/quotes.txt
   ```

   Any unmarked run of 8 or more words that matches is a FAIL; a 6- or 7-word match is a WARN.
3. For each sentence the script flags as a definition, and each concept that names one of the author's own terms, search for the author's definition of that term ("<author> defines <term>"). A definition copied unmarked, even with a word or two changed, is a clear break under Original wording.
4. Read the concepts for structure: do they follow the book's chapters in order with a sentence per chapter? Is any list the book's own toolkit in full?

Name the pages compared in the score note. If no page with the author's wording could be found, say so: the overlap check then rests on the definition searches alone.

### 4. Check claims

Pick at least 8 claims across the file, favoring the ones a reader would act on or repeat: figures, dates, named cases, attributions, every critique, and any view of AI credited to the author. Confirm each in an outside source the scorer reads itself, not in the book's own wording alone. Record each claim, the source and the result (confirmed, off, wrong, not found). Accuracy is scored on these.

Critiques get the closest look, because they are where the first scoring runs found most errors: read each critic's own words in context and check the summary says what they said, about what they said it about. A critique with no named source ("some readers find...") counts as not confirmed unless the scorer can find who said it.

### 5. Score

Score each of the seven lines 1 to 5, half points allowed, using the anchors in `rubric.md`. For each line, cite the passage behind the score in a few words of the summary (those are our words, so quoting them is fine). Then:

- **Pass:** no open gate, every floor met, average 4.3 or higher.
- **Fail:** list the fixes that would lift each line below its floor, most important first. Fixes cut, paraphrase or correct; they never add a claim nobody confirmed.

### 6. Report

The scorer returns a block in this shape, which the run pastes under a "Quality check" heading in that batch's verification note:

```markdown
### Quality check: <Title>

Scorer: separate agent, blind (did not see drafting or verification). Gold control: <which> (<avg>, baseline <avg>).
Mechanical check: <PASS/WARN/FAIL>; reading text <n> words, book-describing <n>, quotes <n>. Gates cleared: <none, or each span and why>.
Wording compared against: <pages>. Overlap runs: <none, or each run>.
Claims checked: <n> (<n> confirmed, <n> off, <n> not found).

| Line | Score | Behind it |
| --- | --- | --- |
| Insight depth | 4.5 | ... |
| Accuracy to the book | 5 | ... |
| Usable AI prompts | 5 | ... |
| AI-era lens | 4.5 | ... |
| Voice | 4 | ... |
| No filler | 4 | ... |
| Original wording | 5 | ... |
| **Average** | **4.57** | **Pass** |

Fixes: <none, or a numbered list>.
```

It ends with one line of log fields (`planning/efficiency/README.md` lists them). The scorer doesn't write in the repo; the run that started it adds the row to `planning/efficiency/log.csv`.

### 7. After a fail

The book gets one fix aimed at the scorer's list, made by the drafter or a fixer, never by the scorer. Then a fresh scorer scores it again. A fix that only removes a source or cuts or softens one sentence may instead be checked by a separate pass that confirms the change and that nothing else in the file rested on it, noted in the verification note (the cleanup pilot did this). If the book fails twice, it is left out of the PR with a note for Joe.

## Gold control

Each run that scores new books also scores one gold-set summary, rotating through the three in `gold-set.md`. The orchestrator hands it to a scorer exactly like a new book, without saying it is the gold control. If its average lands more than 0.4 from its baseline in `gold-set.md`, every score in that run is thrown out and scored again by fresh scorers. Record the control's score in the log with kind `gold-control`.

## Testing a process change

A run that proposes a change to how books are drafted or checked (to cut waste, say) tests it before proposing it:

1. Redraft one gold-set book with the changed process, rotating which one.
2. Have a fresh scorer score the redraft and the gold summary, unlabeled.
3. The change is proposed only if the redraft scores the same or higher on average and no line drops below its floor. Saved tokens never justify a lower score.
4. Record both scores and the tokens or steps saved in the log with kind `process-test`, and put the result under "Quality and efficiency notes for Joe" in the PR.

The redraft is scratch work and is never committed over the gold summary.

## Calibration

Joe scores the three gold-set summaries himself once, using `rubric.md`. The scorer counts as calibrated when its scores land within half a point of his on each line. Until then, scores are provisional and the PR says so. Joe's scores go in `gold-set.md` beside the baselines.
