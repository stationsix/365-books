# 365 Books: Shelf and Contributor Spec (v02)

Dec 14, 2026 · Joe

Working copy: the Claude Doc "2026-12-14_365Books_Shelf-Contributor-Spec_v01". This file is the version Claude Code builds from.

**What changed in v02 (Dec 14).** Joe chose a simpler launch after the persona test and the business plan: one paid tier that opens the whole Library, a free vote on which books come next, and simple sharing. Book credits (formerly tokens), custom ISBN books, the paid Community library and the contributor discount move to a later stage that is built only if paying readers ask for them. Free test accounts that Joe hands out are added. The quality check stays Phase 1, unchanged.

## Overview

365 Books grows from a public reading site into a membership. Joining gives a reader the whole Library. In Joe's words: "I thought if they joined the library, they would get all the books in the library." Members keep a personal shelf, share books and shelves, and vote for free on which books the nightly batch adds next.

**At launch**

| Part | What it holds | Who sees it | Cost to the reader |
| --- | --- | --- | --- |
| The Library | Joe's curated, verified summaries (the 365 list) | Every member | Included in the one paid tier |
| My Shelf | Library books the reader adds and removes | That reader, plus anyone they share it with | Included |
| Sharing | A link to one book or to a shelf | Whoever gets the link | Included |
| Book vote | Requests and upvotes for books not yet in the Library | Every signed-in reader | Free |

**Later, only if paying readers ask for it:** custom books by ISBN paid with book credits, the Community library of reviewed reader summaries, and a discount for contributors whose summaries Joe promotes. The reasons to wait: a free chatbot can make a custom summary, custom ISBN books carry the most copyright risk, credits only make sense for custom books, and a Community needs many readers before it is worth paying for. The design for that stage is kept below under "Later stage" so nothing from Joe's list is lost.

Three rules run through everything. Each book is generated once and reused. Nothing a reader generates becomes public without Joe's review. And quality comes first: every nightly batch is scored against a rubric and a gold set of Joe's best summaries, and it trims bloat only where that score holds, proposing changes to Joe rather than adopting them itself.

**How to use this spec.** Claude Code builds it one phase per scheduled run, in order (see the phased build plan). Each run works on a branch, opens a pull request and leaves the merge to Joe, as the repo's CLAUDE.md already requires. Lines marked *(inferred)* are Claude's proposal, not something Joe said; confirm or change them before the phase that depends on them.

## Current system (read from the repo on Dec 14, 2026)

The site today is static and has no accounts, database or payments, so every member feature depends on the accounts and hosting move that is still Joe's call.

- **Stack:** Astro 7.4 static site, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`. Public repo `stationsix/365-books`.
- **Books:** one markdown file per book in `src/content/books/<slug>.md`, checked against the schema in `src/content.config.ts` and the template in `planning/summary-template.md`. 238 files, all `status: verified`. Only `verified` and `published` books get pages.
- **Quality rules:** third person, at most 2 short quotes, 5 to 7 tagged key concepts (Transcends, Evolves, Expires), a separate verification pass recorded in `planning/verification/`, no claims left for Joe to check against a print copy.
- **Nightly batch:** the routine "365 Books daily batch" runs at 1:23 AM Eastern, reads CLAUDE.md, drafts and verifies up to 3 books, and opens one pull request from a branch (building on any open PR). The Dec 14 run stopped when it hit the account's usage limit.
- **Accounts and hosting plan:** `planning/accounts-hosting-brand.md` leans toward Supabase (Google sign-in, row-level security), Cloudflare hosting, a private repo and a custom domain. It is marked "exploring, Joe deciding" and nothing is built.
- **Goal fit:** Joe's notes describe 365 Books as a hobby and showcase, with a business possible later. A paid membership is that later step, so the decisions log should record the change once Joe confirms it.

## User stories

**Reader (launch)**

1. As a member, I can read every summary in the Library.
2. As a visitor who hasn't joined, I can read the free starter set and see what membership adds *(inferred: see open question on the free starter set)*.
3. As a member, I can add a Library book to My Shelf or remove it, and re-add it any time.
4. As a member, books on my shelf stay available to me while I'm a member (see open question on lapsed members).
5. As a member, I can share one book with a link. The person who opens it sees the book's title, key concepts and one prompt, and joins to read the full summary.
6. As a member, I can share a named shelf, such as a book club list, with a link. The people who open it see the books on it, and members can read them in full and copy the shelf to their own.
7. As a signed-in reader, member or not, I can request a book that isn't in the Library and upvote other readers' requests, for free.
8. As a reader, I see when a book I voted for joins the Library.
9. As a member, when I finish a book (read it and worked through its prompts), I can check it off at the end, and it counts toward my own progress to 365, saved to my account so it shows on any device.

**Admin (Joe, launch)**

10. As admin, I see book requests ranked by votes and choose which ones go into the nightly batch.
11. As admin, I can give a test user a free account with an end date, and end it early, so I can get feedback before and after the paid launch.
12. As admin, I can set the membership price and the free starter set.
13. As admin, I read each nightly run's quality and efficiency notes (quality scores and tokens per book) in its pull request and decide which process changes to adopt.

**Later stage (only if paying readers ask)**

14. As a member, I can enter an ISBN for a book that isn't in the Library and spend a book credit to get a private summary of it on My Shelf, reusing an existing summary if someone already generated that book.
15. As a member, I can recommend a custom book from my shelf for the Community library.
16. As a contributor, when Joe promotes my summary to the Library, I see a discount on next month's bill and which book earned it.
17. As admin, I review custom summaries ranked by demand and promote one to the Library or the Community, or decline it.

## Data model changes

The Library stays as markdown in the repo, the single source of truth it is today; everything reader-specific lives in a database. The tables below assume Supabase Postgres with row-level security on every table, per the leaning in `planning/accounts-hosting-brand.md` *(inferred: the stack isn't confirmed)*.

**Launch tables**

| Table | Purpose | Key fields |
| --- | --- | --- |
| `profiles` | One row per reader | `user_id`, `email`, `role` (reader or admin), `source` (how they found the site), `created_at` |
| `subscriptions` | Paid membership state, mirrored from the payment provider | `user_id`, `plan`, `status`, `period_start`, `period_end`, provider customer and subscription ids |
| `access_grants` | Free and test accounts Joe hands out | `user_id`, `reason` (beta, workshop, comp), `granted_by`, `starts_at`, `ends_at`, `revoked_at`, `note` |
| `works` | One row per book, across editions, so each book is generated once | `id`, `isbns[]`, `title`, `author`, `match_key` (normalized title + author), `library_slug` (null unless in the Library) |
| `shelves` | A reader's shelves: My Shelf by default, plus named shelves to share | `id`, `owner_id`, `name`, `is_default`, `created_at` |
| `shelf_items` | What each shelf holds | `shelf_id`, `work_id`, `added_at`, `removed_at` |
| `share_links` | Links to one book or one shelf | `id`, `token` (random, unguessable), `created_by`, `target_type` (book or shelf), `target_id`, `created_at`, `revoked_at` |
| `book_requests` | Books readers want added | `id`, `work_id`, `requested_by`, `status` (open, planned, added, declined), `created_at`, `decided_at` |
| `book_votes` | One vote per reader per request | `request_id`, `user_id`, `created_at` |
| `reading_progress` | Books a reader has checked off as finished | `user_id`, `work_id`, `completed_at`; one row per reader per book |
| `settings` | Values Joe can change | membership price, free starter set (list of slugs) |

Rules the schema must enforce:

- **Member check:** a reader is a member while they have an active `subscriptions` row or an `access_grants` row that has started, hasn't ended and isn't revoked. One function answers this, and every gated page and query uses it.
- **Privacy:** a reader can read only their own shelves, shelf items, votes and reading progress, with a test proving one reader can't read another's rows. A shared shelf is readable through its `share_links` token only, and only while the link isn't revoked.
- **What a link shows:** a book link to a non-member shows the title, author, key concepts and one prompt, never the full summary *(inferred: this keeps copyright risk down and gives a reason to join)*.
- **One request per book:** `works.match_key` is unique, so a second request for the same book adds a vote instead of a duplicate. One vote per reader per request.
- **Nothing deleted:** removing a shelf item sets `removed_at`; re-adding clears it.
- **Library sync:** a script reads `src/content/books/*.md` and upserts matching `works` rows with `library_slug`, so shelves point at Library books without copying them.

**Later-stage tables** (added only when the later stage is approved): `summaries` for private and Community summaries, `credit_ledger` (book credits granted and spent), `custom_requests`, `nominations` and `contributor_credits`. Their fields are under "Later stage".

## Membership and billing

One paid tier opens the whole Library. There are no tokens, credits or add-ons at launch.

- **Price:** set in `settings`. The business plan's starting point to test *(inferred)*: a founding-member price around $49 to $69 a year, with a monthly option near $7.
- **What's free:** the free starter set of books, sharing previews, and the book vote. Everything else in the Library is for members *(inferred: see open question on the free starter set)*.
- **Free and test accounts:** an `access_grants` row makes a reader a member without paying, until its end date. Joe gives them to test users once the site is public, and later to workshop attendees. In Joe's words, he wants to "create some free accounts that I can allocate to some test users so that I can start getting feedback". Each grant has an end date *(inferred default: 60 days)*, and Joe can end one early.
- **Renewal trust:** the pricing page states the renewal date and price plainly, and members can cancel themselves in one place. Billing surprises are the most common complaint about summary apps.

**Running cost** The membership is priced on the Library, which the nightly batch builds. If Library generation moves to the Claude API, it needs its own key and billing, separate from the Claude plan that runs the batch today.

## Book vote

The vote is how readers ask for books, and it replaces the token queue as the signal for what to add next, with no reader-chosen copyright exposure.

- **Request:** a signed-in reader enters a title, author or ISBN. The app matches it to an existing `works` row or creates one *(inferred: lookup in a public book database such as Open Library)*, and adds a vote if the book is already requested.
- **Upvote:** any signed-in reader can upvote an open request once.
- **Admin view:** Joe sees open requests ranked by votes, with the requester count, and marks a request planned, added or declined with a reason.
- **Into the batch:** marking a request planned adds it to the list the nightly batch picks from, through a file the batch already reads *(inferred: e.g. a `planning/requested-books.md` export written by a script)*. The book goes through the normal batch and the quality check like any other pick.
- **Closing the loop:** when a requested book's page goes live, the request is marked added and voters see it on their account page *(inferred: email notice later, through the email service)*.
- **Scope:** the request form says the Library covers business and adjacent books *(inferred: see open question)*.

## Sharing

Sharing serves a team lead running a book club as much as a reader passing on one idea.

- **Share a book:** every book page has a Share button that makes a link. A member who opens it reads the full book; anyone else sees the title, author, key concepts and one prompt, with a Join button.
- **Share a shelf:** a member can make a named shelf, such as "Q1 book club", and share it with a link. The page lists the books in order. Members who open it can read each book and copy the shelf to their own; others see the list and the book previews.
- **Control:** the owner can revoke any link, and a revoked link shows nothing.
- **Not in v1** *(inferred)*: team plans billed per seat, shelves owned by a team, and discussion guides. Revisit when a team lead asks.

## Admin promotion flow and review checklist (later stage)

This applies only once custom books exist. Custom summaries stay private by default. In Joe's words, "I don't want to necessarily make that available to everyone." Promotion is the only way one goes public, and it is also when editorial and copyright review happens, so Joe can adopt a popular book a reader already paid for instead of rerunning it with his own tokens.

**Two ways in**

1. **Demand:** the admin queue lists private summaries ranked by the number of readers who requested the same work, newest activity first. Joe opens one and picks Library, Community or Decline.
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
| Community | Summary becomes a Community summary; it shows to members with Community access. Joe decides whether this earns a discount too (open question). |
| Library | A scheduled Claude Code run converts it to `src/content/books/<slug>.md`, runs the separate verification pass, records it in `planning/verification/`, and opens a PR. When Joe merges, the contributor credit is issued. |
| Decline | Stays private for the readers who have it; the reason is stored. No credit. |

The Library is 365 books by name and design. Promoting reader books into it means the Library either grows past 365 or a promoted book takes a slot from a current pick. That is Joe's call, and the Library promotion path should wait for it.

## Content guardrails for generation

These hold for every summary, and the extra checks matter most for custom books in the later stage, because no human reads those before the reader does.

- **Original words:** paraphrase in the house voice. At most 2 quotes, each under 25 words. No chapter-by-chapter or section-by-section retelling, no reproduced tables, exercises or frameworks verbatim. The summary points readers to the book; it never stands in for it.
- **Length:** about 1,200 to 1,500 words, the same as the Library.
- **Two passes:** a drafting call writes the summary; a separate verification call that never saw the drafting prompt checks it against the rules above and against outside sources, and can pass, fix small issues, or fail it.
- **No guessing:** if the book can't be identified, or reliable outside sources about it are too thin to confirm claims, decline instead of writing from memory.
- **AI-era lens:** the same labeled house voice; never guess an author's view on AI.
- **Labeling (later stage):** a private custom summary shows "AI-generated summary, not yet reviewed" until it is promoted.
- **Prompt version:** every generated summary stores its prompt version and model, so a later prompt fix can find and regenerate summaries made with an older one.

**Legal groundwork (not legal advice).** Publish a DMCA takedown address and register a DMCA agent before the paid launch *(inferred, from the business plan)*. Before any paid custom shelf, the terms should say custom summaries may be reviewed and added to the Library or the Community, contributors grant permission for that, and an IP attorney reviews the summary format, the terms and the promotion flow.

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

Eleven launch phases, each sized for one scheduled Claude Code run that ends in one pull request Joe merges, then a later stage that is not built until Joe approves it. Phase 1 can start now; Phases 3 onward wait on Joe's accounts and hosting decisions.

**Scheduling.** The shelf build runs on its own routine on Tuesdays and Fridays at 3:37 AM Eastern, one phase and one pull request per run, in the order below, starting with Phase 1 once this spec is merged. Each run starts by checking for its own open PR and continues it instead of starting fresh, the same rule the book batch follows. A run that can't move without Joe, including any run that reaches the later stage before Joe approves it, opens no PR and says why.

**Launch**

1. **Quality check, efficiency log and spec in the repo.** Add `planning/quality/rubric.md`, `planning/quality/gold-set.md` with Joe's picks and baseline scores, the scorer instructions, and `planning/efficiency/log.csv`. Add a "Quality and efficiency notes for Joe" section to the PR description, and propose (not make) the CLAUDE.md lines that turn the check on for the nightly book batch. This phase helps the book batch right away, before any member work.
   - Accepts when: the files exist, `npm run build` passes, and the PR lists the proposed CLAUDE.md wording for Joe.
2. **Homepage progress fix (interim).** The homepage section "02 / Progress to 365" (`src/components/ProgressGrid.astro`) reads stale today. Its "Published" count only counts books with `status: published`, but all 238 live books are `status: verified`, so it shows 0 while 238 pages are live. Its "Read by Joe" count and dark cells come from `joe_read`, Joe's own reading log, so the section reads as Joe checking off books. Until reader accounts exist, change it to show site progress only: count every book with a live page (the same `verified` or `published` filter the site uses for pages) toward 365, show "Live" and "To go", and drop "Read by Joe" from the grid, the legend and the screen-reader label. Leave "03 / Latest summaries" (the newest three) unchanged. Leave the Reader zero page and the "Not read yet" line on book pages as they are (see open questions). Needs no decision from Joe.
   - Accepts when: the homepage shows the live count out of 365 (238 today) with "To go" as the rest, no "Read by Joe" appears in the section, and `npm run build` passes.
3. **Hosting move, step 1.** Follow the migration order in `planning/accounts-hosting-brand.md`: Cloudflare config, `site` and `base` moved to the domain root, Joe checks it locally. Needs Joe's domain and Cloudflare connection first.
   - Accepts when: the site builds and serves from the domain root on a Cloudflare preview link with every book page working.
4. **Database schema and security.** Supabase migrations for the launch tables, row-level security on each, the member-check function, and an automated test that one reader can't read another's shelves or votes.
   - Accepts when: migrations apply to a fresh project and the cross-reader test passes in CI.
5. **Library sync.** A script that reads `src/content/books/*.md` and upserts `works` rows with `library_slug`, safe to run twice.
   - Accepts when: running it twice leaves one row per live book and no duplicates.
6. **Sign-in and My Shelf.** Google sign-in, Add to shelf and Remove buttons on each book page, and a My Shelf page. Every signed-in reader can use the shelf for now; the member gate comes in Phase 7.
   - Accepts when: a test reader can add, remove and re-add a Library book, and a signed-out visitor still reads the site as today.
7. **Member access and free test accounts.** The member gate on full summaries, the free starter set from `settings`, and an admin page to grant, extend and end `access_grants` with an end date. Until payments go live, grants are the only way in, so Joe can invite test users for feedback.
   - Accepts when: a granted reader reads every book, an expired or revoked grant falls back to the starter set, a non-admin can't grant, and the starter set stays readable signed out.
8. **Reader progress to 365.** A "Mark as finished" check at the end of each book page for signed-in members, after the prompts. Checking it saves a `reading_progress` row; unchecking it removes the book from the count. A member's account page shows their own grid and count of finished books out of 365, and the homepage progress section shows that count beside site progress when they are signed in. Signed-out visitors see site progress only, as in Phase 2. Stored in the database, not browser storage, so it follows the reader across devices.
   - Accepts when: a member checks off a book and sees their count go up on their account page and the homepage on another browser, unchecking lowers it, one reader can't see another's progress, and a signed-out visitor sees site progress only.
9. **Sharing.** Share buttons for a book and for a named shelf, the share pages, copy-to-my-shelf, and revoking a link.
   - Accepts when: a non-member opening a book link sees only the preview, a member sees the full book, and a revoked link shows nothing.
10. **Book vote.** Request form, upvotes, the admin ranked list with planned, added and declined, and the export the nightly batch reads.
   - Accepts when: two readers requesting the same book give one request with two votes, a reader can't vote twice, and marking a request planned updates the export file.
11. **Payments.** One paid tier through the payment provider *(inferred: e.g. Stripe)*, monthly and yearly prices from `settings`, webhook sync to `subscriptions`, self-serve cancel, and the terms, privacy and DMCA pages, drafted for attorney review.
   - Accepts when: in the provider's test mode, joining opens the Library, cancelling ends it at period end, a renewal updates the dates, and a reader with both a grant and a subscription is counted once.

**Later stage: build only after Joe approves it in the decisions log**

Gate: paying readers ask for custom books, Joe records the go-ahead in `planning/decisions-log.md`, and the IP attorney review is done. Until then a run that reaches Phase 12 opens no PR and says the later stage is waiting on Joe.

12. **Book credits.** A `credit_ledger` where 1 credit equals 1 new book, the balance shown in books, a monthly allowance per member, and admin grants and refunds.
    - Accepts when: balance equals the ledger sum after grants, spends and refunds, and only admins can grant.
13. **Custom ISBN request.** ISBN entry, match to an existing `works` row or create one, show the price in credits, debit on confirm, queue the request, reuse an existing summary when one exists.
    - Accepts when: two readers requesting the same book share one queued summary, and a bad ISBN costs nothing.
14. **Generation worker.** A server-side scheduled job that drafts each queued summary with the Claude API, runs the separate verification call with the guardrails, stores the result privately, and refunds on failure. Records cost per summary.
    - Accepts when: 5 test books run end to end, failures refund, and the PR reports the measured cost per summary.
15. **Admin queue and review checklist.** Demand-ranked list of private summaries and reader recommendations, the checklist, and Community, Library and Decline actions.
    - Accepts when: only admins can open the queue, and every decision stores its checklist and reason.
16. **Promotion to the Library and contributor discount.** A run that turns an approved candidate into a repo markdown file, verifies it, opens a PR, and after merge applies a discount to the contributor's next invoice, with the optional cap. Waits on Joe's 365-count answer.
    - Accepts when: one promoted book builds and passes verification, and its discount lands once, capped and uncapped, in test mode.
17. **Community library.** Recommend for the Community, the Community browse page, and access as Joe decides then (an add-on, a higher tier, or included).
    - Accepts when: only readers with Community access can read a Community summary, and they can shelve it.

**Later-stage design notes**

- **Book credits, not tokens:** one credit equals one book, shown in books. Credits pay only for new custom summaries; a book someone already generated costs the same or less (open question). Credits have no cash value *(inferred)*.
- **Contributor discount:** when Joe promotes a reader's custom summary to the Library, the reader who first generated it earns a discount on next month's subscription, not credits. Joe's words: tokens are "funny money", so the reward is a real discount. Several promotions in a month stack, and Joe is fine with a heavy contributor effectively riding free ("We'd have to work it out"). An optional cap sits in `settings`, off by default. If the contributor's membership has lapsed, the discount waits for their next paid month *(inferred)*.
- **Tables:** `summaries` (`work_id`, `tier` private or community or library, `status`, `body_md`, `prompt_version`, `model`, `cost`, `created_by`, `verification_notes`), `credit_ledger` (`user_id`, `delta`, `reason`, `ref_id`), `custom_requests` (`user_id`, `work_id`, `summary_id`), `nominations` (`summary_id`, `nominated_by`, `target`, `status`, `checklist`, `decided_at`, `notes`) and `contributor_credits` (`user_id`, `summary_id`, `amount`, `billing_period`, `applied_at`, `capped`).
- **Limits:** a per-reader daily cap on custom requests, and generation in overnight batches to keep spend predictable *(inferred)*.

## Open questions for Joe

The first two block the build beyond Phase 1; the rest can be answered before the phase that needs them.

1. **Stack (blocks Phase 3 on):** confirm Supabase, Google sign-in, Cloudflare hosting, a private repo and the domain, as leaned in `planning/accounts-hosting-brand.md`.
2. **Business step (blocks Phase 3 on):** a paid membership turns 365 Books from a hobby showcase into a paid product. Confirm, so it goes in the decisions log.
3. **Free starter set (Phase 7):** which books stay free to read signed out? The business plan suggests 10 of the strongest.
4. **Test accounts (Phase 7):** how long should a free test account last by default, and roughly how many will you hand out?
5. **Lapsed members (Phase 7):** when a membership ends, does the reader keep a read-only view of their shelf and progress, or fall back to the starter set?
6. **Scope of requests (Phase 10):** business and adjacent books only, or any nonfiction?
7. **Price and provider (Phase 11):** the monthly and yearly price, and the payment provider (Stripe is the likely default).
8. **Library size (later stage):** does the Library grow past 365 when you promote reader books or add voted books, or does a new book replace a current pick?
9. **Reader zero (Phase 2 or later):** keep the Reader zero page and the "Not read yet" line on book pages as your own reading log, or retire them once readers track their own progress?
10. **Later-stage numbers:** credits per month, the price of a custom book, whether a repeat request costs less, whether unused credits roll over, the discount per promotion and the cap, and whether a Community acceptance earns a discount.

## Joe's list, item by item

| Joe's item (Dec 14) | Where it lives in this spec |
| --- | --- |
| AI improves the process from its own runs: quality first, less bloat | Self-improving step; Quality check; Phase 1 |
| The Library: core books, included | Overview; Membership and billing; Phase 7 |
| Joining gives all the books in the Library | Overview; Membership and billing; Phases 7 and 11 |
| My Shelf: add from the Library | User story 3; Phase 6 |
| My Shelf: custom ISBN | Later stage, Phase 13 |
| Add or remove items on a shelf | User story 3; Data model rules; Phase 6 |
| Books on a shelf stay available | User story 4; open question 5 |
| Share a book or a shelf (book club) | Sharing; Phase 9 |
| Free votes on which books come next | Book vote; Phase 10 |
| Reader checks off a finished book and it counts toward their own progress to 365 | User story 9; Phase 8 |
| Homepage progress section shows site progress, not Joe's reading, until accounts exist | Phase 2 |
| Free accounts for test users after the public move | Membership and billing; Phase 7 |
| The Community: books run by customers, added cost | Later stage, Phase 17 |
| Recommend a book from my shelf for the Community | User story 15; Admin promotion flow; Phase 15 |
| Subscription tokens build custom shelves | Later stage as book credits, Phase 12 |
| Custom summaries private by default | Admin promotion flow; Content guardrails |
| Admin promotes a popular reader summary without rerunning it | Admin promotion flow; Phases 15 and 16 |
| Contributor reward is a discount, not tokens; heavy contributors riding free is fine; optional cap | Later-stage design notes; Phase 16 |
