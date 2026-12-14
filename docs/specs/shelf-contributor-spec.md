# 365 Books: Shelf and Contributor Spec (v01)

Dec 14, 2026 · Joe

Working copy: the Claude Doc "2026-12-14_365Books_Shelf-Contributor-Spec_v01". This file is the version Claude Code builds from.

## Overview

365 Books grows from a public reading site into a subscription with three tiers of books: the Library (Joe's core list, included), My Shelf (each reader's own collection, built with subscription tokens), and the Community (books readers added, sold as an add-on). Readers who contribute a summary that Joe promotes into the Library get a discount on next month's subscription.

| Tier | What it holds | Who sees it | Cost to the reader |
| --- | --- | --- | --- |
| The Library | Joe's curated, verified summaries (the 365 list today) | Every subscriber | Included in the subscription |
| My Shelf | Library or Community books the reader adds, plus custom ISBN summaries they pay tokens for | That reader only | Library adds are free; custom ISBNs cost tokens |
| The Community | Readers' custom summaries that passed Joe's review | Subscribers with the Community add-on | Add-on price |

Three rules run through everything below. Each book is generated once and reused. Nothing a reader generates becomes public without Joe's review. And quality comes first: every nightly batch is scored against a rubric and a gold set of Joe's best summaries, and it trims bloat only where that score holds, proposing changes to Joe rather than adopting them itself.

**How to use this spec.** Claude Code builds it one phase per scheduled run (see the phased build plan). Each run works on a branch, opens a pull request and leaves the merge to Joe, as the repo's CLAUDE.md already requires. Lines marked *(inferred)* are Claude's proposal, not something Joe said; confirm or change them before the phase that depends on them.

## Current system (read from the repo on Dec 14, 2026)

The site today is static and has no accounts, database or payments, so every shelf feature depends on the accounts and hosting move that is still Joe's call.

- **Stack:** Astro 7.4 static site, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. Public repo `stationsix/365-books`.
- **Books:** one markdown file per book in `src/content/books/<slug>.md`, checked against the schema in `src/content.config.ts` and the template in `planning/summary-template.md`. 238 files, all `status: verified`. Only `verified` and `published` books get pages.
- **Quality rules:** third person, at most 2 short quotes, 5 to 7 tagged key concepts (Transcends, Evolves, Expires), a separate verification pass recorded in `planning/verification/`, no claims left for Joe to check against a print copy.
- **Nightly batch:** the routine "365 Books daily batch" runs at 1:23 AM Eastern, reads CLAUDE.md, drafts and verifies up to 3 books, and opens one pull request from a branch (building on any open PR). The Dec 14 run stopped when it hit the account's usage limit.
- **Accounts and hosting plan:** `planning/accounts-hosting-brand.md` leans toward Supabase (Google sign-in, row-level security), Cloudflare hosting, a private repo and a custom domain. It is marked "exploring, Joe deciding" and nothing is built.
- **Goal fit:** Joe's notes describe 365 Books as a hobby and showcase, with a business possible later. Subscriptions and paid tokens are that later step, so the decisions log should record the change once Joe confirms it.

## User stories

**Reader**

1. As a subscriber, I can browse the Library and read any summary in it.
2. As a subscriber, I can add a Library book to My Shelf, or remove it, at no token cost.
3. As a subscriber, I can enter an ISBN for a book that isn't in the Library and spend tokens to get a summary of it on My Shelf.
4. As a subscriber, if someone already generated that ISBN, I get the existing summary instead of waiting for a new one.
5. As a subscriber, I can see my token balance and what each action will cost before I confirm it.
6. As a subscriber, books on my shelf stay available to me (see open question on lapsed subscriptions).
7. As a subscriber with the Community add-on, I can browse and shelve Community books.
8. As a subscriber, I can recommend a custom book from my shelf for the Community library.
9. As a contributor, when Joe promotes my summary to the Library, I see a discount on next month's bill and a note saying which book earned it.

**Admin (Joe)**

10. As admin, I see every custom summary readers paid for, ranked by how many readers asked for the same book, so I can spot popular books without paying to generate them myself.
11. As admin, I can promote a custom summary to the Library or to the Community, or decline it, after a review checklist.
12. As admin, I can set prices: monthly tokens per plan, token cost of a custom summary, the Community add-on price, the contributor discount and an optional discount cap.
13. As admin, I can grant or refund tokens by hand, for beta testers or a failed summary.
14. As admin, I read each nightly run's quality and efficiency notes (quality scores and tokens per book) in its pull request and decide which process changes to adopt.

## Data model changes

The Library stays as markdown in the repo, the single source of truth it is today; everything reader-specific lives in a database. The tables below assume Supabase Postgres with row-level security on every table, per the leaning in `planning/accounts-hosting-brand.md` *(inferred: the stack isn't confirmed)*.

| Table | Purpose | Key fields |
| --- | --- | --- |
| `profiles` | One row per reader | `user_id`, `email`, `role` (reader or admin), `created_at` |
| `subscriptions` | Plan state, mirrored from the payment provider | `user_id`, `plan`, `community_addon` (bool), `status`, `period_start`, `period_end`, provider customer and subscription ids |
| `works` | One row per book, across editions, so each book is generated once | `id`, `isbns[]`, `title`, `author`, `match_key` (normalized title + author), `library_slug` (null unless in the Library) |
| `summaries` | Every summary of a work, whatever its tier | `id`, `work_id`, `tier` (library, community, private), `status` (queued, generating, draft, failed, in\_review, verified, declined), `body_md`, `prompt_version`, `model`, `token_cost`, `created_by`, `verification_notes`, `created_at` |
| `shelf_items` | What each reader keeps | `user_id`, `summary_id`, `source` (library, community, custom), `added_at`, `removed_at` |
| `token_ledger` | Every token grant and spend; balance is the sum | `user_id`, `delta`, `reason` (monthly\_grant, custom\_summary, refund, admin\_adjust), `ref_id`, `created_at` |
| `requests` | Each reader request for a work, the demand signal for promotion | `user_id`, `work_id`, `summary_id`, `created_at` |
| `nominations` | A reader's recommendation for the Community, or Joe's promotion candidate | `summary_id`, `nominated_by`, `target` (community, library), `status`, `reviewer`, `checklist` (json), `decided_at`, `notes` |
| `contributor_credits` | Discounts earned by promotion | `user_id`, `summary_id`, `amount`, `billing_period`, `applied_at`, `capped` (bool) |
| `settings` | Prices and limits Joe can change | monthly tokens per plan, custom summary cost, Community add-on price, discount per promotion, discount cap (nullable) |

Rules the schema must enforce:

- A reader can read only their own `shelf_items`, `token_ledger`, `requests` and `contributor_credits`, with a test proving one reader can't read another's rows.
- A `private` summary is readable by readers who requested it or hold it on their shelf, and by admins. It is never listed publicly.
- `works.match_key` is unique, so a second request for the same book attaches to the existing summary instead of generating again.
- Removing a shelf item sets `removed_at`; it never deletes the summary, and re-adding a removed custom book costs nothing *(inferred)*.
- A Library sync script reads `src/content/books/*.md` and upserts matching `works` and `summaries` rows with `tier = library`, so shelves can point at Library books without copying them.

## Token and billing rules

The subscription pays for the Library and a monthly token allowance; tokens pay only for new custom summaries; contributor rewards are money off, not tokens.

**What each action costs**

| Action | Cost |
| --- | --- |
| Read or shelve a Library book | Included in the base subscription |
| Shelve a Community book | Needs the Community add-on; no tokens *(inferred)* |
| Custom ISBN, book never generated before | Tokens, set in `settings` |
| Custom ISBN, book already generated by someone else | Same token price *(inferred; see open questions)* |
| Remove a book from My Shelf | Free; tokens aren't refunded |
| Custom summary that fails generation or verification | Tokens refunded automatically |

**Token rules**

- Each plan grants a set number of tokens at the start of each billing period, written to `token_ledger` as `monthly_grant`.
- The app shows the price and the reader's balance before they confirm a custom ISBN, and debits only on confirm.
- Tokens are debited when the request is queued and refunded if the summary fails, so a reader never pays for nothing.
- Whether unused tokens roll over is an open question; the ledger supports either.
- Tokens have no cash value and can't be bought separately in v1 *(inferred)*.

**Contributor discount**

- When Joe promotes a reader's custom summary to the Library, the reader who first generated it earns a discount on next month's subscription, written to `contributor_credits`. Joe's words: tokens are "funny money", so the reward is a real discount.
- The discount amount per promotion lives in `settings` and is applied to the next invoice through the payment provider (for example a one-time coupon or account credit) *(inferred mechanism)*.
- Several promotions in one month stack. Joe is fine with a heavy contributor effectively riding free.
- An optional cap (for example, no more than one free month in a row) sits in `settings`, off by default, as a safety valve Joe can tune later.
- If the contributor's subscription has lapsed, the credit waits for their next paid month *(inferred)*.

**Running cost** Custom summaries generated for paying readers need the Claude API with its own key and billing, separate from the Claude plan that runs the nightly book batch. Set the token price only after a measured cost per summary from Phase 8.

## Admin promotion flow and review checklist

Custom summaries stay private by default. In Joe's words, "I don't want to necessarily make that available to everyone." Promotion is the only way one goes public, and it is also when editorial and copyright review happens, so Joe can adopt a popular book a reader already paid for instead of rerunning it with his own tokens.

**Two ways in**

1. **Demand:** the admin queue lists private summaries ranked by the number of readers who requested the same work (`requests`), newest activity first. Joe opens one and picks Library, Community or Decline.
2. **Reader recommendation:** a reader with a custom book on their shelf presses "Recommend for the Community". That creates a `nominations` row with `target = community`, and it joins the same queue, marked as recommended.

**Review checklist (stored on the nomination)**

- [ ] The work matches the ISBN and the right edition, title and author.
- [ ] The summary follows `planning/summary-template.md`: sections, 5 to 7 tagged key concepts, third person.
- [ ] Original words throughout: at most 2 quotes, each under 25 words; no chapter-by-chapter retelling; reads as a summary, not a replacement for the book.
- [ ] Every factual claim is confirmed by a source other than the book itself, or cut.
- [ ] Nothing in it is personal to the reader who generated it.
- [ ] Fits the site's scope (business and adjacent) *(inferred; see open questions)*.
- [ ] For Library only: scored with the persona panel and rubric like any batch pick, and placed in a theme.

**What happens after a decision**

| Decision | Result |
| --- | --- |
| Community | Summary gets `tier = community` and `status = verified`; it shows to add-on subscribers. Joe decides whether this earns a discount too (open question). |
| Library | A scheduled Claude Code run converts it to `src/content/books/<slug>.md`, runs the separate verification pass, records it in `planning/verification/`, and opens a PR. When Joe merges, the summary links to the Library slug and the contributor credit is issued. |
| Decline | Stays private for the readers who have it; the reason is stored. No credit. |

The Library is 365 books by name and design. Promoting reader books into it means the Library either grows past 365 or a promoted book takes a slot from a current pick. That is Joe's call, and the Library promotion path should wait for it.

## Content guardrails for generation

Custom summaries use the same template and voice rules as the Library, with extra checks built into generation, because no human reads them before the reader does.

- **Original words:** paraphrase in the house voice. At most 2 quotes, each under 25 words. No chapter-by-chapter or section-by-section retelling, no reproduced tables, exercises or frameworks verbatim. The summary points readers to the book; it never stands in for it.
- **Length:** about 1,200 to 1,500 words, the same as the Library.
- **Two passes:** a drafting call writes the summary; a separate verification call that never saw the drafting prompt checks it against the rules above and against outside sources, and can pass, fix small issues, or fail it. A failed summary refunds the reader's tokens.
- **No guessing:** if the book can't be identified from the ISBN, or reliable outside sources about it are too thin to confirm claims, decline the request and refund instead of writing from memory.
- **AI-era lens:** the same labeled house voice; never guess an author's view on AI.
- **Labeling:** a private summary shows "AI-generated summary, not yet reviewed" until it is promoted.
- **Prompt version:** every summary stores `prompt_version` and `model`, so a later prompt fix can find and regenerate summaries made with an older one.
- **Rate limits:** a per-reader daily cap on custom requests, and generation runs in scheduled batches rather than on the spot, to keep API spend predictable *(inferred)*.

**Legal groundwork (not legal advice).** The terms of service should say custom summaries may be reviewed and added to the Library or the Community, and that contributors grant permission for that. Before launching paid custom shelves, have an IP attorney review the summary format, the terms and the promotion flow.

## Self-improving step: same quality, less bloat

Quality is the goal and token efficiency comes second. Each nightly batch looks at how earlier batches built their books and removes waste, but a change is kept only if the Quality check below scores the same or higher. There is no nightly token target, and a book that genuinely needs more work gets it.

**The problem it solves.** Joe's experience: a couple of extra runs in one day can use a month's allowance for only about 9 to 12 books. The repo shows one likely source: summary files grew from an average of about 2,100 words (October) to about 2,700 (December), while the template asks for 1,200 to 1,500 words of reading text. File counts include front matter and prompts, so the trend matters more than the exact gap *(inferred: other likely waste is rereading the whole repo each run, sources fetched and never used, and redrafts)*.

**Each night**

1. Log every book in `planning/efficiency/log.csv`: words, tokens where the run can see them, sources fetched, drafting attempts, whether verification passed first time, what it fixed, and its Quality check score.
2. Look for waste in the recent log: steps that never change the result, reading more of the repo than the batch needs, unused sources, and length past the template.
3. Propose at most 3 changes, each tested against the gold set first (see Quality check), in the PR under "Quality and efficiency notes for Joe".

**Rules**

- A change is accepted only if the gold-set score holds or improves and no rubric line drops below its floor. Saved tokens never justify a lower score.
- No book ships below the pass threshold; it is redone or left out of the PR with a note.
- A run never edits CLAUDE.md, the routine prompt, its schedule, the rubric or the gold set. Joe adopts a change by merging it.
- Automatic rollback: if a merged change is followed by gold-set or new-book scores below the threshold, the next run reverts that change in its PR and says why.

## Quality check

A written rubric, a small gold set of Joe's best summaries, a pass threshold and a scorer that didn't write the book. It guards new books every night and every proposed process change. Joe and Claude build it together in Phase 1, and Joe owns the rubric and the gold set.

**Rubric** (`planning/quality/rubric.md`), each line scored 1 to 5:

| Criterion | What a 5 looks like | Floor |
| --- | --- | --- |
| Insight depth | Explains why each idea matters and how the ideas connect, not just what they are | 4 |
| Accuracy to the book | Every claim matches the book and is confirmed by an outside source; examples sit under the right concept | 5 |
| Usable AI prompts | Prompts carry the book's ideas, ask about the reader's situation first, and produce something a reader can act on today | 4 |
| AI-era lens | Each Transcends, Evolves or Expires tag has a specific reason, not a generic one | 4 |
| Voice | Third person in the book's flavor, house voice for the lens, no stock AI phrasing, no em dashes | 4 |
| No filler | Every paragraph earns its place; length within the template | 4 |
| Original wording | At most 2 short quotes, no chapter-by-chapter retelling | 5 |

**Pass threshold** *(inferred numbers, Joe to tune)*: an average of 4.3 or higher and every floor met.

**Gold set** (`planning/quality/gold-set.md`): 3 summaries Joe picks as his best, with their baseline scores.

- Joe's pick 1: pending Joe's pick
- Joe's pick 2: pending Joe's pick
- Joe's pick 3: pending Joe's pick

Candidates from the repo, suggested by Claude and pending Joe's pick:

- *Good Strategy Bad Strategy*: one of the three pilots that set the template on Oct 16, and close to the target length (about 1,900 words).
- *Flow*: Joe ranked it first in Mindset for Builders, and it stays lean (about 2,200 words).
- *The Mom Test*: a practical book whose prompts have to be usable right away, so it tests the prompts line hardest.

**How scoring works**

- A separate scorer agent that never saw the drafting scores each new book and each gold-set test, blind, citing the line in the summary behind each score.
- Calibration: Joe scores the gold set once himself. The scorer counts as calibrated when its scores land within half a point of his on each line.
- Testing a change: redraft one gold-set book with the changed process (rotating which book) and score it against the original. The whole set is rerun once a month, which keeps testing cost bounded.
- Every score goes in the log, so quality drift shows up next to token use.

## Phased build plan

Twelve phases, each sized for one scheduled Claude Code run that ends in one pull request Joe merges. Phase 1 can start now; Phases 2 onward wait on Joe's accounts and hosting decisions, and Phases 8 and 11 on his pricing and Library-size answers.

**Scheduling** *(inferred)*: run the shelf work as its own routine, one phase per run, on nights the book batch doesn't run (for example Tuesday, Thursday and Saturday), so the two never compete for the same usage window. The Dec 14 book run stopped at the usage limit, which argues for spacing them. Each run starts by checking for its own open PR and continues it instead of starting fresh, the same rule the book batch follows. A run that can't move without Joe opens no PR and says why.

1. **Quality check, efficiency log and spec in the repo.** Add `planning/quality/rubric.md`, `planning/quality/gold-set.md` with Joe's picks and baseline scores, the scorer instructions, and `planning/efficiency/log.csv`. Add a "Quality and efficiency notes for Joe" section to the PR description, and propose (not make) the CLAUDE.md lines that turn the check on for the nightly book batch. This phase helps the book batch right away, before any shelf work.
   - Accepts when: the files exist, `npm run build` passes, and the PR lists the proposed CLAUDE.md wording for Joe.
2. **Hosting move, step 1.** Follow the migration order in `planning/accounts-hosting-brand.md`: Cloudflare config, `site` and `base` moved to the domain root, Joe checks it locally. Needs Joe's domain and Cloudflare connection first.
   - Accepts when: the site builds and serves from the domain root on a Cloudflare preview link with every book page working.
3. **Database schema and security.** Supabase migrations for the tables in this spec, row-level security on each, and an automated test that one reader can't read another's shelf, ledger or requests.
   - Accepts when: migrations apply to a fresh project and the cross-reader test passes in CI.
4. **Library sync.** A script that reads `src/content/books/*.md` and upserts `works` and `summaries` (`tier = library`), safe to run twice.
   - Accepts when: running it twice leaves 238 or more Library rows (one per live book) and no duplicates.
5. **Sign-in and My Shelf for Library books.** Google sign-in, Add to shelf and Remove buttons on each book page, and a My Shelf page.
   - Accepts when: a test reader can add, remove and re-add a Library book, and a signed-out visitor still reads the Library as today *(inferred: whether the Library stays public is an open question)*.
6. **Token ledger and admin grants.** Balance display, admin grant and refund, monthly grant job. No payments yet; beta testers get tokens by hand.
   - Accepts when: balance equals the ledger sum after grants, spends and refunds, and only admins can grant.
7. **Custom ISBN request.** ISBN entry, lookup against a public book database *(inferred: e.g. Open Library)*, match to an existing `works` row or create one, show the price, debit on confirm, queue the request.
   - Accepts when: two readers requesting the same book share one `works` row and one queued summary, and a bad ISBN costs nothing.
8. **Generation worker.** A server-side scheduled job that drafts each queued summary with the Claude API, runs the separate verification call with the guardrails, stores the result, and refunds on failure. Records cost per summary.
   - Accepts when: 5 test books run end to end; failures refund; the PR reports the measured cost per summary so Joe can set the token price.
9. **Admin queue and review checklist.** Demand-ranked list of private summaries and reader recommendations, the checklist, and Community, Library and Decline actions.
   - Accepts when: only admins can open the queue, and every decision stores its checklist and reason.
10. **Promotion to the Library.** A run that turns an approved candidate into a repo markdown file per the template, runs the verification pass, records it, opens a PR, and issues the contributor credit after merge. Waits on Joe's 365-count answer.
    - Accepts when: one promoted book builds, passes verification, and its contributor credit appears once.
11. **Community tier.** Recommend for the Community button, Community browse page, and access gated on the add-on.
    - Accepts when: a reader without the add-on can't read a Community summary, and one with it can shelve it.
12. **Payments.** Payment provider subscriptions *(inferred: e.g. Stripe)*, the Community add-on, webhook sync to `subscriptions`, monthly token grant on renewal, and contributor discounts applied to the next invoice with the optional cap. Includes the terms and privacy pages, drafted for attorney review.
    - Accepts when: in the provider's test mode, a subscription, an add-on, a renewal grant and a capped and uncapped discount all land correctly.

## Open questions for Joe

The first two block the build beyond Phase 1; the rest can be answered before the phase that needs them.

1. **Stack (blocks Phase 2 on):** confirm Supabase, Google sign-in, Cloudflare hosting, a private repo and the domain, as leaned in `planning/accounts-hosting-brand.md`.
2. **Business step (blocks Phase 2 on):** subscriptions turn 365 Books from a hobby showcase into a paid product. Confirm, so it goes in the decisions log.
3. **Library size (blocks Phase 10):** does the Library grow past 365 when you promote reader books, or does a promoted book replace a current pick?
4. **Public Library:** does the Library stay free to read for signed-out visitors, with the subscription adding shelves and custom books, or does it move behind the subscription?
5. **Lapsed readers:** when a subscription ends, do shelf books stay readable (read-only), or only while subscribed?
6. **Repeat requests:** when a second reader asks for a book someone already generated, do they pay full tokens, fewer, or none?
7. **Rollover:** do unused tokens carry over to the next month?
8. **Community rewards:** does a summary accepted into the Community also earn a discount, or only Library promotions?
9. **Scope of custom books:** business and adjacent books only, or any nonfiction?
10. **Numbers:** plan price, tokens per month, tokens per custom summary, Community add-on price, discount per promotion, and the cap if any. Phase 8 measures cost per summary to inform these.
11. **Payments:** which payment provider (Stripe is the likely default)?

## Joe's list, item by item

| Joe's item (Dec 14) | Where it lives in this spec |
| --- | --- |
| AI improves the process from its own runs: quality first, less bloat | Self-improving step; Quality check; Phase 1 |
| The Library: core books, included | Overview; Token and billing rules |
| My Shelf: add from the Library or a custom ISBN | User stories 2 to 4; Phases 5 and 7 |
| The Community: books run by customers, added cost | Overview; Phase 11 |
| Recommend a book from my shelf for the Community | User story 8; Admin promotion flow |
| Subscription tokens build custom shelves | Token and billing rules; Phase 6 |
| Add or remove items on a shelf | User story 2; Data model rules |
| Books on a shelf stay available | User story 6; open question 5 |
| Custom summaries private by default | Admin promotion flow; Data model rules |
| Admin promotes a popular reader summary without rerunning it | Admin promotion flow; Phases 9 and 10 |
| Contributor reward is a discount, not tokens; heavy contributors riding free is fine; optional cap | Token and billing rules; Phase 12 |
