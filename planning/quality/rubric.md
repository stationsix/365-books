# Quality rubric

Every new summary, and every proposed change to how summaries are made, is scored against this rubric by a scorer that didn't write the book (see `scorer.md`). Joe owns this file; runs never edit it. Spec: "Quality check" in `docs/specs/shelf-contributor-spec.md`.

## How a book passes

A book passes when all three hold:

1. **No open gate.** `node scripts/quality-check.mjs <slug>` shows no FAIL, or the scorer has cleared each FAIL in writing (see `scorer.md`, "Gates").
2. **Every floor met.** No line below its floor in the table.
3. **Average of 4.3 or higher** across the seven lines.

The threshold and floors are a starting point for Joe to tune *(inferred numbers from the spec)*. A book that fails gets one fix aimed at the scorer's notes and is scored again; if it fails twice it is left out of the pull request with a note for Joe. Saved tokens never justify a lower score.

Scores are whole or half points. Each score cites the line or passage in the summary behind it.

| Line | What a 5 looks like | Floor |
| --- | --- | --- |
| Insight depth | Explains why each idea matters and how the ideas connect, not just what they are | 4 |
| Accuracy to the book | Every claim matches the book and is confirmed by an outside source; examples sit under the right concept | 5 |
| Usable AI prompts | Prompts carry the book's ideas, ask about the reader's situation first, and produce something a reader can act on today | 4 |
| AI-era lens | Each Transcends, Evolves or Expires tag has a specific reason, not a generic one | 4 |
| Voice | Third person in the book's flavor, house voice for the lens, no stock AI phrasing, no em dashes | 4 |
| No filler | Every paragraph earns its place; length within the template | 4 |
| Original wording | At most 2 short quotes, no copied definitions or toolkits, no chapter-by-chapter retelling, no paid summary sources | 5 |

## What each score means

### Insight depth (floor 4)

- **5:** Every concept says why it matters, and the summary shows how the ideas connect (one idea carried through concept, lens and prompt, or concepts that build on each other). A reader could explain the book's argument, not just list its parts.
- **4:** Most concepts say why they matter; one or two only describe.
- **3:** Concepts are listed and described, but the "why" is thin or generic, and nothing ties them together.
- **2:** Reads as a list of terms with definitions.
- **1:** Misses the book's central argument.

### Accuracy to the book (floor 5)

- **5:** Every claim the scorer checked matches the book and an outside source (publisher, author, interviews, reviews, research the book cites). Names, dates, figures and attributions are right; each example sits under the concept it illustrates.
- **4:** One claim can't be confirmed, or one detail is slightly off (a year, a figure, which chapter or edition).
- **3:** One claim is wrong, or a critique or AI view is credited to the wrong person.
- **2:** Several wrong claims.
- **1:** The summary misrepresents the book's thesis.

A claim that can't be confirmed is a 4 even if it is probably right: Joe has no print copies, so nothing is left for him to check.

### Usable AI prompts (floor 4)

- **5:** Each prompt carries the book's ideas inside it, asks about the reader's situation first, ends in something the reader can act on (a plan, a draft, a decision this week), and uses a [paste ... here] slot when it needs the reader's material. Tool-neutral. The project starter names the core ideas and how to keep working.
- **4:** All prompts work; one is generic or leans on the AI's memory of the book rather than the ideas it states.
- **3:** Prompts restate the summary or ask for an essay instead of an action.
- **2:** Prompts skip the reader's situation or the book's ideas.
- **1:** Prompts missing or broken.

### AI-era lens (floor 4)

- **5:** Every "Why it ..." line gives a reason specific to that concept and to AI (what changes, for whom, and why), the lens section adds a verdict beyond restating those lines, and the tag tally matches the headings. Never guesses the author's view on AI; any real view is dated and sourced.
- **4:** Mostly specific; one tag reason is generic ("AI makes this faster").
- **3:** Several reasons are generic or interchangeable between concepts, or the lens only restates the "Why it" lines.
- **2:** Tags look arbitrary, or the lens is hype.
- **1:** Puts words in the author's mouth about AI.

### Voice (floor 4)

- **5:** Book sections are third person in the book's own flavor (Grove sounds like an engineer, Norman like a curious scientist); the lens and "Why it" lines are the plain, direct house voice; no stock AI phrasing; no em or en dashes; reader-facing text names no AI product (the disclosure's "Written by Claude (Anthropic)" is authorship and stays).
- **4:** One lapse (a stock phrase, an unsupported superlative, a stiff passage).
- **3:** Several lapses, or the book sections read like generic summary prose.
- **2:** Slips into the author speaking in first person, or reads like marketing copy.
- **1:** House rules broken throughout.

### No filler (floor 4)

- **5:** Reading text within about 1,200 to 1,500 words (prompts, related books, the disclosure and the list section not counted); every paragraph earns its place; critiques about 100 words; nothing said twice.
- **4:** Within about 100 words of the range, or one paragraph that repeats another.
- **3:** Over about 1,600 words, critiques that run long, or several paragraphs that restate.
- **2:** Padded throughout.
- **1:** Mostly padding.

### Original wording (floor 5)

This line carries the template's "Original words (copyright)" rules (`planning/summary-template.md`). It has a floor of 5 because a wording problem on a public page can't be fixed after the fact (git history keeps it while the repo is public).

- **5:** All of these hold:
  - at most 2 quotes from the book across the whole file, prompts and project starter included, each under 25 words, each in quotation marks and confirmed in a reliable source;
  - no unmarked run of 8 or more words that matches the book or a listed source (including the author's own definitions of their terms);
  - organized by idea, with no chapter-by-chapter or part-by-part tour and no list of chapter titles;
  - no signature toolkit reproduced (a full list of the book's questions, steps, exercises, tables or checklists); the tool is named and explained, with at most one item quoted;
  - book-describing text ("The big idea" and the concept explanations, without the "Why it" lines) about 900 words or less;
  - no paid summary service (SuperSummary, Shortform, getAbstract, Blinkist, Readingraphics, Mindtools book summaries, LitCharts and the like) and no site hosting an unauthorized full copy among the sources.
- **4:** One borderline item: a near-match of 6 or 7 words, a toolkit mostly but not fully reproduced, book-describing text near 1,000 words, or a third quoted span whose source is unclear.
- **3:** One clear break: an author's definition copied unmarked, a third quote, a full toolkit, a chapter tour, or a paid summary service among the sources.
- **2:** Two clear breaks.
- **1:** Three or more, or the summary could stand in for the book.

## The gold set

`gold-set.md` holds the three summaries every score is compared with, and their baseline scores. A scorer run whose gold control lands more than 0.4 from its baseline average is thrown out and scored again (see `scorer.md`).
