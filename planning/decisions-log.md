# 365 Books decisions log

| Date | Decision |
| --- | --- |
| 2026-10-16 | Focus on business books; mindset/self-help admitted with a business angle, about a 25% cap (raised from 15%) |
| 2026-10-16 | 365 books in 12 themes of about 30 each; no calendar dates |
| 2026-10-16 | Summaries in third person with the book's flavor; the AI-era lens in a labeled house voice (not the author's voice) |
| 2026-10-16 | Transcends / Evolves / Expires tag on every key concept, rolled up into a public scoreboard |
| 2026-10-16 | Thin slice: read-only public site, Joe's progress via GitHub Issue + Action; no reader logins in v1 |
| 2026-10-16 | Own repo (stationsix/365-books) on GitHub Pages, Astro + Pagefind; code kept outside Google Drive |
| 2026-10-16 | Hobby/showcase scope; no e-commerce |
| 2026-10-16 | No launch date: publish as soon as possible, release in batches; Joe is reader zero |
| 2026-10-16 | Section 10 "How it made the list": persona scorecard on every book page |
| 2026-10-16 | Amazon buy links via ASIN + one site-wide affiliate tag; apply to Associates after ~20 summaries are live |
| 2026-10-16 | "Key ideas" renamed "Key concepts" |
| 2026-10-16 | Domain: wait until there is content |
| 2026-10-16 | Each book appears in one theme only; the panel debates the best fit |
| 2026-10-16 | Nontraditional books (e.g. free online Wardley Maps) are welcome |
| 2026-10-16 | Scoring method locked: final = average of rubric and panel; debate near the cutoff |
| 2026-10-16 | Each persona brings 3 to 5 wildcard nominees per batch, tagged by nominator |
| 2026-10-16 | Section 5 becomes "Apply it with AI": 3 copy-ready prompts (grounded in the summary, ask about the reader first) plus a Claude Project starter |
| 2026-10-16 | Batch 1 (Strategy) approved; 3 pilots verified (Good Strategy Bad Strategy, My Years with General Motors, Wardley Maps) |
| 2026-10-16 | Design: Terminal Ledger layout, Circuit palette; lime #B8F35A is the brand and the Transcends color; dark only |
| 2026-10-17 | Walking-skeleton site live at stationsix.github.io/365-books with the 3 pilots |
| 2026-10-17 | Repo is the single home: planning moved from Google Drive into planning/; the Drive folder is a frozen backup |
| 2026-10-17 | Versioned filenames dropped: stable names, edit in place, git keeps history. Dated names only for point-in-time records |
| 2026-10-17 | Batch 2 (Innovation and Technology) approved as drafted: 30 picks, 5 alternates; Drucker's Innovation and Entrepreneurship takes one of his 2 slots; Prediction Machines kept alongside Power and Prediction; non-US gap (5 of 30) accepted |
| 2026-10-17 | Batch 3 (Mindset for Builders): Flow ranked 1st over Mindset (Joe's call; scores unchanged). Inner Excellence (Joe's nomination) debated and lost 4 to 2; it replaces Self-Reliance as an alternate |
| 2026-10-17 | Honorable mentions: up to 3 per theme, from books that missed the list (alternates allowed), in two lanes: crowd favorite (culturally popular, scored low) and specialist's pick (the theme's lead persona scored it 5). Short card on a new Honorable mentions page; no summary; not part of the 365. Lead personas so far: Strategy, the Professor; Innovation and Technology, the Modernist; Mindset for Builders, the Mindset Coach |
| 2026-11-22 | Batch 3 (Mindset for Builders) approved as drafted: The 7 Habits stays in Mindset; the modern-era skew (22 of 35 from 2010 on) accepted |
| 2026-11-22 | Batch 4 (Management, Teams and Culture) approved with one change: Drucker's last slot is saved for The Effective Executive in Habits, Focus and Performance, so Work Rules! replaces The Practice of Management (now an alternate). Taylor's Principles of Scientific Management kept; no AI-specific management book accepted |
| 2026-11-22 | Unattended nightly runs: a scheduled task drafts and verifies up to 3 books, pushes a branch and opens a PR; only Joe merges to main |
| 2026-11-22 | Theme order for the remaining batches is Claude's call; Joe approves each selection |
| 2026-11-23 | Joe has no print copies: unconfirmed claims are resolved from other excerpts or cut before a PR, never left for him to check against the book |
| 2026-11-26 | The Art of War follows the Lionel Giles translation (1910, public domain) rather than Griffith or Minford, so every claim and quote can be checked against the full text; Joe agreed |
| 2026-11-26 | Optional `year_display` front-matter field shows a label (e.g. "c. 5th century BC") for books without a modern publication year; the numeric `year` stays for data |
| 2026-11-26 | Translated classics (e.g. The Prince, The Book of Five Rings) follow a public-domain translation whenever one exists, so the full text can be checked |
| 2026-12-05 | Batch 5 theme is Habits, Focus and Performance (Joe's call). Lead persona for its honorable mentions: the Skeptic. Selection drafted for approval |
| 2026-12-05 | Batch 5 swaps (Joe): Building a Second Brain in for Hyperfocus, The Procrastination Equation in for The ONE Thing. The Miracle Morning replaces Eat That Frog! as a crowd-favorite honorable mention; The Procrastination Equation's specialist card is dropped now that it's a pick |
| 2026-12-05 | Honorable mentions gain a third lane, top runner-up: the highest-scoring book that missed the list. Batch 5's third card is Digital Minimalism (3.65, kept out only by the author cap) |
| 2026-12-05 | New optional section, further exploration (Joe): books that missed for a structural reason but are useful for a specific purpose. Each card says what the book is, why it's not on the list and what it's useful for. Use only when a book truly fits; no quota. Data in `src/data/further-exploration.json`. First entry: Daily Rituals (Batch 5) |
| 2026-12-05 | Batch 5 selection approved (Joe, in conversation, after merging PR #44). Summaries can start |
| 2026-12-08 | Batch 6 theme is Leadership (Claude's call under the 2026-11-22 rule; it had the most books routed to it from earlier batches). Lead persona for its honorable mentions: the Reader's Advocate. Selection drafted for approval |
| 2026-12-08 | Honorable mentions (Joe): books kept out only by the site's own rules (author cap, overlap) get cards first; crowd favorites fill any slot left. Batch 6 cards: Leadership Without Easy Answers, How the Mighty Fall, The 21 Irrefutable Laws of Leadership |
| 2026-12-08 | Batch 6 selection approved (Joe, in conversation): both Pfeffer books kept; The Prince not lifted, so the list follows the scores. Summaries can start after Batch 5 |
| 2026-12-10 | Batch 7 theme is Entrepreneurship (Claude's call under the 2026-11-22 rule; Joe agreed in conversation). It had the biggest open canon and 14 books routed to it. Lead persona for its honorable mentions: the Operator. Selection drafted for approval |
| 2026-12-10 | Batch 7 (Entrepreneurship) selection approved (Joe): 30 picks as drafted. Keep The 4-Hour Workweek; he finds it more relevant in the AI era, not less. Scores win over author gender balance: flag the balance, but don't swap picks to fix it. Running Lean becomes an honorable mention without displacing any pick. Cards: The Startup Owner's Manual, Running Lean, Delivering Happiness |
| 2026-12-13 | Batch 8 theme is Marketing and Brand (Claude's call under the 2026-11-22 rule; Joe agreed in conversation). It had the most books routed to it from earlier batches (13). Lead persona for its honorable mentions and tie-breaks: the Modernist. Selection drafted for approval |
| 2026-12-13 | Batch 8 flag 1 (Joe): Influence stays in Sales, Persuasion and Negotiation. New optional placement notes: a short line under a theme's list on the home page telling readers where a famous book they'd expect there actually lives, linking to it once its summary is live. Data in `src/data/placement-notes.json`; first entry: Influence under Marketing and Brand |
| 2026-12-13 | Batch 8 flag 2 (Joe): Seth Godin's two-book cap holds. Purple Cow stays 9th and This Is Marketing 8th; Permission Marketing stays an honorable mention. Placement notes don't mention batches, since readers don't think in batches |
| 2026-12-13 | Author cap clarified (Joe): at most 2 books per author within a theme; the cap does not cross themes. Overflow (an author's 3rd or 4th book in a theme) moves to an honorable mention if its score merits one. A book that misses on score but has a huge reputation can still get an honorable mention or a placement note. Applies from Batch 8 on; earlier batches were drafted under a site-wide cap and are not reopened unless Joe asks. Settles Batch 8 flag 3: Made to Stick stays, and Decisive stays eligible for Decisions |
| 2026-12-13 | Batch 8 (Marketing and Brand) selection approved (Joe): 30 picks as drafted, with the Modernist as lead persona. Cards: Permission Marketing, The 22 Immutable Laws of Marketing, Zag. Summaries can start |
| 2026-12-13 | Per-theme author cap applied to finished batches (Joe): grow the affected themes rather than take live summaries down. The Practice of Management joins Management, Teams and Culture (31 books, 9th) and Digital Minimalism joins Habits, Focus and Performance (31 books, 18th). Decisions and Money drop to 29 each so the total stays 365. A World Without Email replaces Digital Minimalism as Habits' top runner-up card. Other cap exclusions were within their own theme, below the cutoff or also overlaps, so nothing else changes. Rank numbers in 35 live summaries and six panel notes describing the old site-wide cap updated |
| 2026-12-14 | Batch 9 theme is Sales, Persuasion and Negotiation (Joe asked for the next section's list while Marketing and Brand summaries continue). Lead persona for its honorable mentions and tie-breaks: the Professor, by rotation. Seven public lists this time, so persuasion and negotiation each had their own. Selection drafted for approval |
