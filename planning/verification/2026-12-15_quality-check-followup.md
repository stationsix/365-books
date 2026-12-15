# Quality check follow-up: four books

Fixes from the Phase 1 test run (blind scores in `planning/efficiency/log.csv`, 2026-12-15), checked by a separate review pass that didn't make them. No pirated full texts, Everand, Scribd or paid summary sites opened.

## Selling the Invisible

- SoBrief (paid summary site) removed from sources. The points the earlier check had backed with "Lifeclub and SoBrief" all still rest on free sources: the Picasso sketch tied to pricing (Lifeclub, Mick Mel's notes), middle prices signal good but not great (Lifeclub; Mick Mel and Marketing-psycho warn against the middle), a brand as insurance (Lifeclub; Mick Mel's warranty section). SAS no longer appears in the summary.
- Bio sentence reworded so it no longer matches the publisher's wording. Phi Beta Kappa at Stanford confirmed by the BenBella and Hachette author pages; law review and University of Oregon School of Law by the Psychology Today contributor page (both listed). The 1988 founding date was not on any of these three pages; it is unchanged from the batch verification.

## $100M Offers

- Small Business Trends critique corrected. The reviewer's point was about Hormozi's consulting (only companies over $3 million in sales, probably leaving out most solopreneurs), with the book and a free course steering readers toward that work; the review is strongly positive. The earlier text applied the remark to the book.

## Building a StoryBrand

- Everand podcast link replaced with the podcast.app page for part two of Bryce McNabb's Storytelligent critique (October 4, 2021; a follow-up to an earlier critique; whether a business is always the guide or one guide among others). The sentence now dates the critique by its second part, since part one's date was found only on Everand.
- Villain line reworded away from Miller's own definition; still matches his framework (root, relatable, singular villain) per Nate Liason's and Will Patrick's notes. The transformation line reworded from a stock phrase; a fair paraphrase of Miller's aspirational identity.
- Two "Why it transcends" lines rewritten in the house lens voice to say why the idea holds in the AI era. They make no claim about Miller's views on AI.

## The Design of Everyday Things (gold set)

- Two critiques cut: "much of the evidence is anecdotal" (no reviewer found saying so about this book; the one "anecdotal" charge found was aimed at a later Norman essay) and "some readers find the human-centered process generic" (unattributed). Added Cosma Shalizi's review of the original edition (meandering, anecdotes and digressions, never asks whether designers will adopt the principles), with his review added to sources.
- Prompt gloss of the gulf of execution reworded; matches the Nielsen Norman Group definition credited to Norman (added to sources).
- This is a gold-set book. The edit is small and the gold set file is unchanged; its baseline score stays Joe's call.

## Script check

`node scripts/quality-check.mjs` on all four: PASS, no FAIL or WARN.
