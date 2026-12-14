# 365 Books

A public, read-only website of AI-written summaries of 365 essential business books, in 12 themes released in batches (no calendar dates). The angle: AI transparency, plus an AI-era lens that tags every key concept Transcends, Evolves or Expires. A hobby and showcase for Joe, meant to stretch his skills rather than become a business.

Live: https://stationsix.github.io/365-books/ (deploys on every push to `main`).

## Where things live
- `src/content/books/<slug>.md`: the summaries, one file per book. The single source of truth.
- `planning/`: decisions log, design system, summary template, selection batches, verification notes. Astro ignores it.
- `README.md`: commands and how the build checks each book.
- Working brief (claude.ai doc): https://claude.ai/code/artifact/048a5b86-5c86-4752-9b3d-d8ef7d41ff9b

## What matters
- Summaries follow `planning/summary-template.md`. Book sections are third person in the book's flavor, never the author speaking. The AI-era lens is one labeled house voice. Never guess an author's view on AI.
- Translated classics follow a public-domain translation whenever one exists, so every claim and quote can be checked against the full text.
- At most 2 short quotes per summary. A book counts as verified only after a separate review pass that didn't see the drafting checks its claims; record what it found in `planning/verification/`.
- Author cap: at most 2 books per author within a theme (not across themes). Overflow goes to an honorable mention if its score merits it; a famous book that misses can get an honorable mention or a placement note (`src/data/placement-notes.json`).
- Book selection uses the persona panel and rubric described in the batch files; record real decisions in `planning/decisions-log.md`. Each batch also names up to 3 honorable mentions (crowd favorite or specialist's pick; rule in the decisions log), carded in `src/data/honorable-mentions.json`.
- No em dashes, no stock AI phrasing.
- Files keep stable names and are edited in place; git is the history. Only point-in-time records (verification notes) carry a date.
- Never push to or merge into `main` without Joe's yes: that publishes the site. Pushing a work branch and opening a pull request is fine; leave the merge to Joe.
- Unattended runs: work through the Next list in order, stop at anything that is Joe's call (selection approvals), and list those open questions at the top of the PR description. Keep the Next list current in the same PR.
- Joe has no print copies of the books. Never leave a claim for him to check against the book: confirm it from another excerpt or reliable source, or cut or soften it, before the PR goes up.
- Joe is new to Astro and GitHub Actions: explain unfamiliar tooling as you go.

## Next
- Batch 1 (Strategy): complete. All 30 picks verified.
- Batch 2 (Innovation and Technology): complete. All 30 picks verified.
- Batch 3 (Mindset for Builders): complete. All 35 picks verified.
- Batch 4 (Management, Teams and Culture): complete. All 31 picks verified (*The Practice of Management*, rank 9, added 2026-12-13 when the author cap became per theme, verified 2026-12-14).
- Batch 5 (Habits, Focus and Performance): complete. All 31 picks verified (*Digital Minimalism*, rank 18, added 2026-12-13 when the author cap became per theme, verified 2026-12-14). Earlier picks: all 30 verified (ranks 28 to 30, Building a Second Brain, The Procrastination Equation and How to Live on 24 Hours a Day, added 2026-12-08). *The Miracle Morning* card carries Joe's own note (the optional `joe_note` field in `src/data/honorable-mentions.json`, shown as "Why it's here, from Joe"); never write or change a `joe_note` without him.
- Batch 6 (Leadership): complete. All 32 picks verified (ranks 31 and 32, *Hit Refresh* and *Leadership Is an Art*, verified 2026-12-10). Selection approved by Joe on 2026-12-08 (`planning/batches/batch06-leadership.md`). Ranks 1 to 12 verified 2026-12-09 (*Turn the Ship Around!*, *Leadership on the Line*, *Immunity to Change*, *What Got You Here Won't Get You There*, *Leading Change*, *Extreme Ownership*, *The First 90 Days*, *Multipliers*, *Team of Teams*, *Act Like a Leader, Think Like a Leader*, *Good to Great*, *Primal Leadership*). Ranks 13 to 15 verified 2026-12-09 (*Unleashed*, *Collective Genius*, *Leadership BS*). Ranks 16 to 18 verified 2026-12-09 (*Why Should Anyone Be Led by You?*, *The Leadership Challenge*, *Start with Why*). Ranks 19 to 21 verified 2026-12-09 (*Power*, *Switch*, *Leadership Is Language*; ranks 20 and 21 swapped to follow the batch file's tie-break). Ranks 22 to 24 verified 2026-12-09 (*Servant Leadership*, *Humble Inquiry*, *Dare to Lead*). Ranks 25 to 27 verified 2026-12-10 (*Great by Choice*, *Why Do So Many Incompetent Men Become Leaders?*, *On Becoming a Leader*). Ranks 28 to 30 verified 2026-12-10 (*Lean In*, *Who Says Elephants Can't Dance?*, *Leadership: In Turbulent Times*).
- Batch 7 (Entrepreneurship): complete. All 30 picks verified (ranks 28 to 30, *The Art of the Start 2.0*, *Company of One* and *High Growth Handbook*, verified 2026-12-13). Selection approved by Joe on 2026-12-10 (`planning/batches/batch07-entrepreneurship.md`). Honorable-mention cards added. Ranks 1 to 3 verified 2026-12-10 (*The Lean Startup*, *The Hard Thing About Hard Things*, *The Mom Test*). Ranks 4 to 6 verified 2026-12-10 (*The E-Myth Revisited*, *The Four Steps to the Epiphany*, *Why Startups Fail*). Ranks 7 to 9 verified 2026-12-10 (*Rework*, *Hackers & Painters*, *Traction*). Ranks 10 to 12 verified 2026-12-11 (*Lean Analytics*, *The Personal MBA*, *Small Giants*). Ranks 13 to 15 verified 2026-12-12 (*The Minimalist Entrepreneur*, *Founders at Work*, *The 4-Hour Workweek*). Ranks 16 to 18 verified 2026-12-12 (*The Founder's Dilemmas*, *Made in America*, *Anything You Want*). Ranks 19 to 21 verified 2026-12-12 (*Let My People Go Surfing*, *Built to Sell*, *The $100 Startup*). Ranks 22 to 24 verified 2026-12-12 (*Shoe Dog*, *Profit First*, *Effectuation*). Ranks 25 to 27 verified 2026-12-12 (*Lost and Founder*, *The Messy Middle*, *Blitzscaling*).
- Batch 8 (Marketing and Brand): selection approved by Joe on 2026-12-13 (`planning/batches/batch08-marketing-brand.md`). Honorable-mention cards added; the *Influence* placement note now shows, since the theme has a live summary. Rank 1 verified 2026-12-14 (*Positioning*). Next: ranks 2 to 4 (*Crossing the Chasm*, *Made to Stick*, *Scientific Advertising*), then the rest in rank order, two or three per run, each with its separate verification pass. *Scientific Advertising* (rank 4) is public domain (1923): verify against the full text.
- Later batches: Claude chooses the theme order and drafts each selection in time to keep summaries flowing. Joe approves each selection before its books are summarized.
- Accounts, hosting and brand (exploring, Joe deciding): reader accounts via Supabase, move to Cloudflare with a private repo and a custom domain, possible new brand name. Read `planning/accounts-hosting-brand.md` first; its open questions are Joe's call.
- Site: progress logging via GitHub Issue form + Action, Pagefind search, Amazon affiliate tag (after ~20 summaries), custom domain once there's content.
- Site maintenance: upgrade Astro to the latest 7.x (local is 7.4.0) and move the markdown plugins in `astro.config.mjs` to the new `unified({...})` setup from `@astrojs/markdown-remark`, so the deprecation warning in `npm run dev` goes away. Do both on a work branch and confirm the build passes before the PR.
