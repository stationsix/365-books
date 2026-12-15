# Summary cleanup

The cleanup brings the summaries published before the copyright rules (`planning/summary-template.md`, "Original words (copyright)") up to those rules and to the quality rubric. Plan approved by Joe on 2026-12-15 ("Start the pilot").

## Tracker

`cleanup-tracker.csv` has one row per summary, screened on 2026-12-15 (all 241 published then). The findings column describes each summary as it stood before any cleanup fix.

- **severity:** 0 clean to 5 serious (unmarked author definitions, a full toolkit reproduced, a chapter tour, more than 2 quotes, paid summary sources).
- **fix_type:** `rewrite` (restructure by idea), `targeted` (fix the flagged passages), `sources` (replace paid summary sources only), `none`.
- **priority:** the order to work in. 0 the pilot, 1 the gold-set misses, 2 to 6 the rest by severity, 8 sources-only, 9 public-domain books (rule breaks with little legal risk), 10 clean or gold set.
- **status:** `queued`, `fixed`, `two strikes` (failed twice, waiting on Joe), `clean`, `gold-set (no change)`.
- **batch:** the `cleanup-NN` PR that fixed it.

The screen was a model read of every file. Its counts are estimates; the fixer rechecks each book before editing.

## How each book is fixed

1. **Fix:** a separate pass edits the summary to the template's copyright rules and drops paid summary sources, replacing them with sources it has read. It cuts and paraphrases; it adds no claim it has not confirmed.
2. **Verify:** a second, separate pass checks every claim it touched, counts quotes across the file, and looks for runs of 8 or more words that match the book or a listed source. It updates "How this summary was made".
3. **Score blind:** a third pass scores the old version, the new version and one gold-set summary (rotating among the three) without knowing which is which. The new version must pass the rubric (average 4.3 or higher, every floor met) and score no lower than the old one on any line. If the gold summary's average moves more than 0.4 from its gold-set score, the run's scores are thrown out and scored again.
4. **Second attempt:** a book that fails gets one more fix aimed at the scorer's notes and is scored again. If it fails twice, it is restored to its published version, marked `two strikes`, and listed for Joe in the PR.

## Limits

- The overlap check against paid summary sites is approximate: those sites refuse scripted downloads, so pages are compared through a web reader, not word for word.
- Git history keeps the old wording while the repo is public.
- The cleanup never edits the rubric, the gold set, the Next list in `CLAUDE.md`, `joe_note`, or any book in an open batch PR.
