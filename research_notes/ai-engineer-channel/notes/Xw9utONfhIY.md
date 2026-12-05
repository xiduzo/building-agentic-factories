# What Your Coding Agent Can't See in the Code - Tom Moor, Linear
- id: Xw9utONfhIY · url: https://www.youtube.com/watch?v=Xw9utONfhIY · date: unknown (AI Engineer, 2026) · minutes: 21
- speaker / org: Tom Moor, Linear (issue tracker); the system he describes runs in his company's product
- substance: 4
- lessons: 25, 46, 42, 43, 29, 30, 16, 58
## Gist
When code is cheap, the failure is not "cannot build" but "cannot keep the product coherent". A coding agent reads the code but misses intent, past decisions, trade-offs, who decides, and recent reverts. Carry that context through the whole line: an intake agent enriches each issue, a review agent checks the change against product history, and a daily loop turns human corrections into rules written back to the instruction file.
## Ideas the course can use
- What the code does not say: the problem and why it matters to the user; earlier decisions and trade-offs; how it should look and feel; other work in flight; who decides; risks such as a recent revert. A checklist for a spec or ticket. (→ 25, → 46)
- Intake agent: collects ideas from many channels, labels, groups, closes duplicates, routes to people, investigates, and leaves a detailed finding on the ticket for the next person or agent (customer value, repeat requests, stack traces, related past issues). (→ 42, → 43)
- The investigation can reproduce the bug and find the real cause, which makes the later automatic fix succeed. (→ 42)
- Fix needs two things beyond context: a way to verify, and CI failures that feed back to the agent. (→ 26)
- Review for fit, not only correctness: the review agent starts from the original issue and intent, then reads product history (decisions, reverts, incidents), overlapping work, the full agent session, and ownership (who must make the trade-off). (→ 30, → 29)
- Examples of catches code review tools miss: a change that held a database transaction open, which an incident months before had flagged; a UI element dropped a year ago that a new change re-added; a label order rule that is written nowhere in the code. (→ 30)
- Distilling loop: once a day an automation reads merged work and review comments, extracts lessons, writes them into instruction files or docs, with a limit so the file does not grow forever. Human judgment becomes context for the next loop. (→ 12, → 58, → 16)
- Human judgment matters more as code gets cheaper. (→ 48)
## Evidence and numbers
- "3 years ago what the intelligence that would have cost you $100 now costs you 5 cents" [00:03:12] (fact candidate: falling cost; chart on slide, needs a source)
- "the failure mode isn't an inability to build ... an inability to maintain coherence" [00:05:27] (claim, no data)
- Dates of change: tab completion 2021, first coding agents 2024 [00:02:11]
## Against the course
- Lesson 12 treats instruction files as advice; he writes learnings back into them but warns against growth. Fits; add the cap.
- His co-founder has argued "factory" is the wrong word (mentioned, not argued here).
## Usable material
- Diagnosis: a change re-adds an icon the team rejected a year ago; first wrong step: the decision never reached the coding agent's context.
- Non-code analogue: a campaign brief that reuses a tagline legal rejected last year; a finance agent unaware of an earlier supplier dispute.
- Prediction: what does a review agent need besides the diff? (intent, history, owner).
- Examples are from his product, not measured; no counts of how often they catch things.
