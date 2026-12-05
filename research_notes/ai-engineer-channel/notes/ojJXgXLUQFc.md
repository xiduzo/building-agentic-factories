# The SDLC You Build Yourself — Andy Wong, Andrei Bocan & Shane Wolf, Atlassian
- id: ojJXgXLUQFc · url: https://www.youtube.com/watch?v=ojJXgXLUQFc · date: unknown (meta has none) · minutes: 58
- speaker / org: Andy Wong, Andrei Bocan, Shane Wolf, Atlassian (vendor workshop)
- substance: 2
- lessons: 42, 44
## Gist
A hands-on product workshop (much of the time lost to venue Wi-Fi) with a long Q&A. The useful part: effort goes to the stages left and right of coding (planning, review, operations), shared context across tools, standards applied as review rules, and an autonomous worker that only takes tickets it is confident about and puts up PRs for people to review.
## Ideas the course can use
- Standards as a reusable review rule: write the rule once, apply it to chosen repositories, the reviewer enforces it on every change. Looser than a linter, but a check by an agent. A listener asked for a binary yes/no check; the team had none. (→ lesson 44)
- Ticket triage by confidence: the worker takes only tickets it can do alone; unclear tickets go to a human to specify ("needs requirements"), done work goes to "needs review". (→ lesson 42; → lesson 48)
- "The reviewing step is where things go to die": people are busy, so the system nudges a person at a good time. A bottleneck at human review. (→ lesson 48; → NEW: review queue as a bottleneck)
- Limits are table stakes: a cap on spend per ticket, per week, per person, and on tickets per user. (→ lesson 46)
- Context engine: search across tickets, docs, chat and code; code is the truth, a doc is a snapshot. A human marks what is authoritative, because automation otherwise makes stale items authoritative. (→ lesson 17 or the context lessons)
- Reduce review noise: filter low-value comments so people resolve more of them. (→ lesson 44)
- Decompose an epic into tickets, each started by automation. (→ lesson 42)
## Evidence and numbers
- "around 40% ... resolution rate which is rather close to human baseline of 45" for agent review comments [~00:05:00] (fact candidate: share of review comments acted on; vendor figure)
- "15,000 repositories across the company" [late] (fact candidate; one org)
## Against the course
- None found. Mostly product description; weak evidence.
## Usable material
- Diagnosis: an agent opens many PRs; the queue grows and nobody reviews; the first wrong step is no cap on PRs per person.
- Non-code: the same triage (confident, unclear, needs review) fits a report or campaign backlog.
- Prediction: "Cap PRs per person at 3 a week. What happens to merge rate?"
