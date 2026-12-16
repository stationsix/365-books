# Summary cleanup

The cleanup brings the summaries published before the copyright rules (`planning/summary-template.md`, "Original words (copyright)") up to those rules and to the quality rubric. Plan approved by Joe on 2026-12-15 ("Start the pilot").

## Tracker

`cleanup-tracker.csv` has one row per summary, screened on 2026-12-15 (all 241 published then). The findings column describes each summary as it stood before any cleanup fix.

- **severity:** 0 clean to 5 serious (unmarked author definitions, a full toolkit reproduced, a chapter tour, more than 2 quotes, paid summary sources).
- **fix_type:** `rewrite` (restructure by idea), `targeted` (fix the flagged passages), `sources` (replace paid summary sources only), `none`.
- **priority:** the order to work in. 0 the pilot, 1 the gold-set misses, 2 to 6 the rest by severity, 8 sources-only, 9 public-domain books (rule breaks with little legal risk), 10 clean or gold set.
- **status:** `queued`, `fixed`, `two strikes` (failed twice in the current batch, restored to its published version), `stuck` (failed a retry round too, waiting on Joe), `clean`, `gold-set (no change)`.
- **batch:** the `cleanup-NN` PR that fixed it. On a `queued` row it names the batch where the book got two strikes, which marks the row as a retry.

The screen was a model read of every file. Its counts are estimates; the fixer rechecks each book before editing.

## How each book is fixed

1. **Fix:** a separate pass edits the summary to the template's copyright rules and drops paid summary sources, replacing them with sources it has read. It cuts and paraphrases; it adds no claim it has not confirmed.
2. **Verify:** a second, separate pass checks every claim it touched, counts quotes across the file, and looks for runs of 8 or more words that match the book or a listed source. It updates "How this summary was made".
3. **Score blind:** a third pass scores the old version, the new version and one gold-set summary (rotating among the three) without knowing which is which. The new version must pass the rubric (average 4.3 or higher, every floor met) and score no lower than the old one on any line. If the gold summary's average moves more than 0.4 from its gold-set score, the run's scores are thrown out and scored again.
3a. **Cut instead of fail:** on Joe's word (2026-12-15: "Switch to cutting"), the accuracy floor stays at 5, but a detail that no source confirms is cut rather than failing the book. Scorers mark each accuracy finding as `wrong` (a source they read contradicts it) or `unconfirmed` (they found no source either way), and quote the passage. When a new version's only shortfalls are `unconfirmed` accuracy findings, with no `wrong` claim, every other floor met and no line below the old version, the batch cuts those exact passages, runs the quality check, and passes the book at accuracy 5 with no rescore. Each cut is listed in the batch's verification note. A `wrong` claim still fails the book. A cut that would empty a concept, a critique or a prompt goes to the second attempt instead.
3b. **Contrast reframes:** on Joe's word (2026-12-16, on the *$100M Offers* opener: "It's the AI speak I despise"), the fix and verify passes rewrite every contrast reframe the quality check flags ("X, not Y", "not X but Y", "it isn't X, it's Y") as a plain statement of what the thing is. A book in a batch PR leaves with none flagged, unless the flagged text is a quote.
4. **Second attempt:** a book that fails gets one more fix aimed at the scorer's notes and is scored again. If it fails twice, it is restored to its published version, marked `two strikes`, and listed for Joe in the PR.
5. **Retry:** on Joe's word (2026-12-15: "fold those into future batches for continued editing"), a `two strikes` row goes back to `queued` in the next batch PR, keeping its batch value. A retry starts from the better of its two failed drafts and the scorers' notes, and reuses the old version's scores from its earlier valid run rather than scoring the published version again. A retry gets two attempts like any book. If it fails both, it is restored again and marked `stuck`, and it waits for Joe instead of going back in the queue.

## Batch size and search budget

Set 2026-12-15 on Joe's ask to finish by 2027-01-08 without lowering the bar. Web searches are shared by every helper in one working session, and the session that ran cleanup 02 ran out partway (about 200 searches, as observed; the limit is not documented). Once searches ran out, scorers could only fetch listed sources, marked true claims "not found", and failed books on the accuracy floor. So each batch is sized to its search budget:

- **Batch size:** 6 books per PR, or 8 when every book in it is `targeted` or `sources`. At most 2 of them are retries, taken first; the rest follow `priority`.
- **Search caps per helper:** fixer 6, second-attempt fixer 3, verifier 3, scorer 15 per scoring run. Fetching a page that is already known (a listed source, the publisher's or author's site) does not count. That keeps a batch near 170 searches and leaves room for rescoring a run thrown out by the gold control.
- **Order:** all fixes, then all verification, then scoring, so scoring is never starved.
- **Claims a scorer can check:** the fix and the verification keep only claims that a page listed in the book's `sources` confirms and that a reader can open free. A claim with no such page is cut, or its page is added to `sources`. Scorers then confirm claims by fetching listed sources and spend their searches on the author's definitions.
- **Log:** each batch's verification note gives the searches used, so the batch size can rise if a batch finishes well under budget or fall if a scorer runs out.

One batch runs per merged PR. At 6 books a batch, the roughly 213 queued books plus retries take about 40 to 45 batches, so finishing by 2027-01-08 needs about 2 merges a day.

## Phrasing sweep

The stock lens line "This is our reading, not the author's" was replaced in every summary outside the gold set on 2026-12-16 (batch 06) with "This section is our own reading". Books fixed before that date still carry other contrast reframes. Each batch PR also sweeps up to 6 of them, earliest batch first: wording only, no claim added or removed, and the verify pass checks each rewrite keeps the meaning. A swept book keeps its `fixed` status; the batch's verification note lists it. On Joe's word (2026-12-16: "Rewrite the gold ones"), the three gold-set summaries had their reframes rewritten in batch 06, wording only, with one exception each in *The Design of Everyday Things* (the Shalizi critique now matches his review) and *Competing Against Luck* (an unconfirmed hours-and-price detail was cut). Their gold-set scores in `gold-set.md` are unchanged. Gold controls scored on the rewritten files have stayed within 0.4, but *Competing Against Luck* now runs about 0.4 below its 4.79 and threw out one run, so the batch notes track it.

## Limits

- The overlap check against paid summary sites is approximate: those sites refuse scripted downloads, so pages are compared through a web reader, not word for word.
- Git history keeps the old wording while the repo is public.
- The cleanup never edits the rubric, the gold set, the Next list in `CLAUDE.md`, `joe_note`, or any book in an open batch PR.
