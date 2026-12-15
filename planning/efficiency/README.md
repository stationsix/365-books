# Efficiency log

`log.csv` has one row per book each time it is scored: a new summary in the nightly batch, a rescore after a fix, a gold control, or a test of a process change. It answers two questions over time: is quality holding, and what does each book cost to make and check.

The run that started the scorer adds the row (the scorer itself doesn't write in the repo). Leave a cell empty when the number isn't known; never guess one.

| Column | What it holds |
|---|---|
| date | Day the book was scored (YYYY-MM-DD). |
| run | Which run: the PR branch, or a short name such as `phase-01-test`. |
| slug | The book's file name without `.md`. |
| kind | `new`, `rescore` (after a fix), `gold-control`, `process-test`, or `baseline` (an already published book scored to see where it stands). |
| reading_words | Words in the reading sections, from `scripts/quality-check.mjs`. |
| book_describing_words | Words that describe the book (Big idea plus the concept lines), from the script. Target 900 or fewer. |
| quotes | Quote count after the scorer's review. Limit 2. |
| sources_listed | Entries in the book's `sources` list. |
| sources_fetched | Pages the scorer actually read while checking. |
| drafting_attempts | Drafts written before the one that went to verification (nightly batch only). |
| verification_first_pass | `yes` if verification found nothing to fix on its first pass. |
| verification_fixes | Number of fixes verification asked for. |
| tokens | Tokens spent drafting and verifying the book, when the run can see them. |
| scorer_tokens | Tokens the blind scorer spent (`~` means rounded). |
| depth to wording | The seven rubric scores, in the order of `planning/quality/rubric.md`: insight depth, accuracy, usable AI prompts, AI-era lens, voice, no filler, original wording. |
| average | Mean of the seven scores, two decimals. |
| pass | `yes` or `no` by the rubric (no open gate, every floor met, average 4.3 or higher). |
| notes | One line: the main reason for a fail, or anything unusual. Your own words; no links. |

The first four rows are Phase 1's test run: three books merged on 2026-12-15 and one gold control, scored with the rubric as first written.
