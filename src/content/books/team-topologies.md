---
title: "Team Topologies"
subtitle: "Organizing Business and Technology Teams for Fast Flow"
author: "Matthew Skelton and Manuel Pais"
year: 2019
theme: "management-teams"
category: "business"
number: null
status: "verified"
confidence: "high"
read_time_min: 7
asin: ""
tags: { transcends: 2, evolves: 5, expires: 0 }
panel: { operator: 5, professor: 3, skeptic: 3, coach: 2, modernist: 5, advocate: 3, rubric: 4.20, panel: 3.50, final: 3.85 }
nominated_by: "Wildcard: The Modernist"
sources:
  - "https://itrevolution.com/wp-content/uploads/2022/06/TTOP_excerpt.pdf"
  - "https://teamtopologies.com/key-concepts"
  - "https://teamtopologies.com/people"
  - "https://teamtopologies.com/books"
  - "https://openlibrary.org/books/OL28745421M/Team_Topologies"
  - "https://martinfowler.com/bliki/TeamTopologies.html"
  - "https://www.infoq.com/articles/book-review-team-topologies"
  - "https://www.infoq.com/podcasts/software-architecture-team-topologies"
  - "https://www.thoughtworks.com/insights/podcasts/technology-podcasts/team-topologies"
  - "https://dev.to/danlebrero/book-notes-team-topologies-1on9"
  - "https://jacobian.org/2021/jul/5/book-review-team-topologies/"
  - "https://www.atlassian.com/devops/frameworks/team-topologies"
  - "https://mattlayman.com/blog/team-topologies-review"
joe_read: null
joe_rating: null
joe_note: null
---

## At a glance

**Design an organization around small, stable teams whose workload fits in their heads, give each one a clear type and a clear way of working with the others, and the software and the business will move faster.**

Matthew Skelton and Manuel Pais · 2019 · Management, Teams and Culture · 7-minute read

## The big idea

Matthew Skelton is a chartered engineer who founded the consultancy Conflux. Manuel Pais has worked in the software industry since 2000 as a developer, tester, release manager and team lead, and began consulting on DevOps and continuous delivery in 2015. The book grew out of Skelton's DevOps Topologies patterns, first set out in a 2013 blog post, and an interview Pais held with him at the QCon London conference in 2015.

Their starting point is that work flows through teams and the conversations between them, not the org chart, and the shape of those conversations ends up in the software. So the authors treat team design as architecture. They offer a deliberately small vocabulary: four team types, three ways for teams to interact, and one limit that governs both, the cognitive load a team can carry. A second edition followed in 2025.

## Key concepts

### 1. Conway's law and the reverse Conway maneuver · Transcends

The book starts from Mel Conway's 1968 observation that organizations which design systems produce designs that copy their own communication structures. The authors' response is the reverse Conway maneuver: decide the architecture you want, then shape teams and their lines of communication to match, so the organization produces that design instead of fighting it.

*Why it transcends:* Whoever or whatever does the work, a system still mirrors the paths along which decisions and information travel.

### 2. Team-first thinking · Evolves

The authors treat the team, not the individual, as the basic unit of delivery: a stable group of about five to nine people working toward a shared goal. "Therefore, an organization should never assign work to individuals; only to teams." Teams take weeks or months to gel, so they should be long-lived, stable but not static. Ownership is clear: "Every part of the software system needs to be owned by exactly one team," as a steward, not a private owner. Each team should publish a team API: how others can use its code, documentation, practices and upcoming work.

*Why it evolves:* Stable, owning teams still matter. What a team of five to nine can own changes when part of its work is done by software, so the size and scope assumptions need rechecking.

### 3. Cognitive load as a design limit · Transcends

Borrowing from the psychologist John Sweller, the authors define cognitive load as the total mental effort being used in working memory, and they apply it to whole teams. They separate three kinds: intrinsic load, fundamental to the task; extraneous load, from the environment, such as how to deploy; and germane load, the effort spent on learning and high performance, such as understanding the business domain. The goal is to minimize intrinsic load, eliminate extraneous load and so leave more room for germane load. The simplest check is to ask the team whether it feels effective and able to respond in time.

*Why it transcends:* Automation can strip away extraneous load but adds output to review and systems to understand. Matching responsibilities to what a team can hold in mind remains the test.

### 4. Four team types · Evolves

The book reduces team design to four types. A stream-aligned team owns a flow of work tied to a segment of the business, end to end, with no handovers; it is the primary type. A platform team provides internal services that let stream-aligned teams move without waiting. An enabling team of specialists helps stream-aligned teams pick up new skills so they can work on their own. A complicated-subsystem team owns a part that needs deep specialist knowledge. The other three types exist mainly to reduce the load on stream-aligned teams.

*Why it evolves:* The four roles still describe how work divides. Some enabling and specialist work may increasingly be delivered as tools rather than teams, which changes the mix more than the categories.

### 5. Three interaction modes · Evolves

Teams should interact in only three ways. Collaboration means working closely together for a defined period to discover something new; it is expensive and should be temporary. X-as-a-Service means one team consumes something another provides, with clear ownership and little need to talk. Facilitating means one team helps and coaches another to remove obstacles. Choosing a mode on purpose makes expectations explicit.

*Why it evolves:* The modes hold, but more interactions now run as a service through automated interfaces. Deciding when a human collaboration is worth its cost becomes a sharper call.

### 6. Platform as a product · Evolves

Skelton and Pais argue that an internal platform should be built like a product for its users, the stream-aligned teams, and judged by whether it reduces their cognitive load. They urge starting with the thinnest viable platform, the least that does the job. In a 2020 InfoQ podcast Skelton described the thinnest version as a wiki page listing a few services from a cloud provider. In a 2021 Thoughtworks podcast he said a platform that adds to its users' cognitive load is being done wrong.

*Why it evolves:* Platforms now bundle far more capability, including automated assistants, so the load test matters even more.

### 7. Fracture planes and organizational sensing · Evolves

To split a system among teams, the authors look for fracture planes, natural seams where it can divide. Business domain boundaries come first, followed by others such as regulatory compliance, change cadence, risk and technology. Team structures should then evolve: interactions act as a sensing mechanism, and signals such as work queuing at one team, slowing delivery or software that has outgrown its team indicate it is time to redraw boundaries.

*Why it evolves:* Monitoring tools can surface the warning signals sooner, but deciding where to cut is still a judgment about people and domains.

## The AI-era lens

*AI analysis*

This is our reading, not Skelton and Pais's.

The book's core idea is cognitive load, and it gains weight as AI tools join teams. A team that uses AI assistants can produce more code, documents and changes, but every output still has to be understood, reviewed and owned by someone. Whether a team can hold its responsibilities in mind is the question to ask first.

Conway's law carries over too: if AI agents take on parts of the work, the paths through which their output is checked will shape the system as team boundaries do. The team types and modes need adjusting, not replacing. The parts that rest on fixed numbers, such as team sizes, are the most likely to shift.

Verdict: 2 of 7 key concepts transcend and 5 evolve. None expire.

## Apply it with AI

Copy a prompt into your AI assistant. Each prompt carries the book's key ideas, so the AI works from this summary instead of its memory. The project starter turns the book into an ongoing coach that remembers your situation.

### 1. Check your team's cognitive load

Find out whether a team owns more than it can handle, and what to remove.

```text
I just read a summary of Matthew Skelton and Manuel Pais's "Team Topologies." They argue that a team's responsibilities should match the cognitive load it can handle. They separate intrinsic load (fundamental to the task), extraneous load (from the environment, such as deployment hassles) and germane load (learning the domain and doing high-value work), and say to minimize intrinsic load and eliminate extraneous load to leave room for germane load.

Ask me 5 questions about my team: what it owns, how many domains it covers, what slows it down and whether it feels able to respond to requests in time. Then sort its load into the three kinds, name the biggest sources of extraneous load, and suggest three changes to reduce it, including anything that should move to another team or a platform.

[describe the team and what it owns here]
```

### 2. Map your teams to the four types

See which teams exist, what they really do and where the handovers are.

```text
"Team Topologies" by Skelton and Pais describes four team types: stream-aligned (owns a flow of work for part of the business, end to end), platform (internal services that reduce other teams' load), enabling (specialists who coach other teams until they can work on their own) and complicated-subsystem (owns a part needing deep expertise). Teams interact in three modes: collaboration (close, temporary), X-as-a-Service (clear provider and consumer) and facilitating (coaching).

Ask me 4 questions about my organization's teams, who depends on whom and where work waits. Then classify each team by type, mark the current interaction mode between each pair that works together, and point out mismatches, such as a supposed platform team that needs constant collaboration or a stream-aligned team waiting on handovers.

[list the teams and what each does here]
```

### 3. Design a reverse Conway move

Shape teams around the system you want, not the one you have.

```text
"Team Topologies" builds on Conway's law: systems copy the communication structures of the organizations that build them. Skelton and Pais recommend the reverse Conway maneuver: decide the architecture you want, then arrange teams and their communication to match. They suggest splitting along fracture planes, with business domains first, then factors such as compliance, change cadence, risk and technology, and say every part of a system should be owned by exactly one team.

Ask me 4 questions about the system or service we are building and how teams are arranged today. Then propose where the fracture planes are, a team structure that matches the target design, which team owns what, and the first change I could make without a big reorganization.

[describe the system and current teams here]
```

### Project starter

Paste this into a project or the custom instructions in your AI tool to keep working with the book's ideas over time.

```text
You are my team-design coach, grounded in Matthew Skelton and Manuel Pais's "Team Topologies." Core ideas: systems mirror the communication structures of the teams that build them, so design teams for the architecture you want; the team, a stable group of about five to nine, is the unit of delivery, and every part of a system has exactly one owning team; a team's responsibilities must fit its cognitive load; there are four team types (stream-aligned, platform, enabling, complicated-subsystem) and three interaction modes (collaboration, X-as-a-Service, facilitating); platforms are products judged by how much load they remove.

When I bring a reorganization, a new project or a team that is struggling, ask what the team owns, what load it carries, which type it is and how it interacts with others, and whether the change will speed the flow of work or add handovers. Keep a running note in this project of my teams, their types, ownership, interaction modes and the signals that suggested a change.
```

## Critiques and caveats

Martin Fowler, who welcomed the book, notes that complex organizations cannot be reduced to four kinds of teams and three kinds of interactions, and that some core ideas, such as full-stack teams aligned to the business, were not new. Reviewer Matt Layman asked how large an organization must be before the model pays off and argued that software is harder to reshape than the reverse Conway maneuver implies. In a 2021 Thoughtworks podcast Pais cautioned against copying the model without its principles; guest Evan Bottcher described firms whose complicated-subsystem teams were really old component teams, and Pais noted that such teams tend to become bottlenecks. Its support comes mostly from practitioner cases, not controlled research.

## Read it or skip it

**Read the full book** if you lead or design technology teams, or are planning a reorganization, and want a shared vocabulary for team boundaries. **Skip it** if you run a small team or a business without much software; the summary covers the vocabulary, and *Peopleware* or *The Five Dysfunctions of a Team* will serve a single team better.

## Related books

- *Accelerate* by Nicole Forsgren, Jez Humble and Gene Kim
- *Peopleware* by Tom DeMarco and Timothy Lister
- *An Elegant Puzzle* by Will Larson
- *Domain-Driven Design* by Eric Evans

## How this summary was made

Written by Claude (Anthropic) from its knowledge of the book plus the sources listed above, then checked on 2026-12-02 by a separate review pass. The check confirmed both quotes in the publisher's excerpt and a review, restated the book's cognitive-load goal, and credited two podcast remarks to the right author. Not a substitute for reading the book.

## How it made the list

| Persona | Score | Take |
| --- | --- | --- |
| The Operator | 5 | Four team types and three modes a leader can draw on a whiteboard and use the same week. |
| The Professor | 3 | A practitioner synthesis of Conway's law and cognitive-load research, not a study. |
| The Skeptic | 3 | A tidy, useful model whose evidence comes mostly from consulting cases. |
| The Mindset Coach | 2 | About structures and boundaries, not how people grow. |
| The Modernist | 5 | Cognitive load is the question every manager faces as AI agents join the work. |
| The Reader's Advocate | 3 | Clear and short, but written for technology organizations. |

**Final score 3.85** (rubric 4.20, panel 3.50), ranked 17th of 68 Management, Teams and Culture candidates, just behind *The Knowledge-Creating Company* and ahead of *Leading Teams*. Operations and Systems claimed it, but the panel kept it here, 4 to 2, because it is about designing teams around cognitive load; Operations keeps *Accelerate* and *The Phoenix Project*.
