# Why Your Company Needs a Context Graph (and How to Build It)
- id: cSz7aL2nl2U · url: https://www.youtube.com/watch?v=cSz7aL2nl2U · date: unknown · minutes: 15
- speaker / org: Gil Feig, co-founder and CTO, Merge (integration vendor; ends with a pitch)
- substance: 3
- lessons: 15, 16, 10
## Gist
Feig uses "context graph" for the company's whole brain, not a graph database: outside systems, stored documents, memory and skills. His case: connecting a few tool servers is not enough. "Which customers were upset last year?" cannot be answered by live lookups, because the ticket system returns a hundred tickets at a time and the agent times out. So some data must be copied and kept locally. A skill tells the agent how this company decides what "upset" means, and where to look.
## Ideas the course can use
- Live lookup versus synced copy: live is simple and cheap and fits "one customer, one action". A copy is needed for questions across a large set, and costs more to build and keep fresh. (→ lesson 15, lesson 10)
- Skills carry company logic: "customer is upset" may mean ticket count at one firm and survey scores at another. The skill says where to look first. (→ lesson 13, lesson 15)
- Four tiers: prompt, skills and memory; live calls; synced data; derived context (summaries saved so the next question skips the work). (→ lesson 15, lesson 16)
- Router in front, summariser behind: send the question to the right place, shrink what came back before the agent sees it. (→ lesson 15, lesson 44)
- Decision order: skill or memory match? then fresh synced data (within a stated age limit)? then live call; loop until enough; store a memory of what was found. (→ lesson 15, lesson 16)
- Keep provenance with every piece: where fetched, when, under which id and permission, whether changed, and what should make it invalid (for example older than a month). (→ lesson 15 step 4, lesson 53, lesson 27)
- "More data is not always better": fresh, high quality, only what you need. Cap how many items you pull (five tickets, not the full history) to avoid timeouts. (→ lesson 15, lesson 6)
- "Tools are not context." (→ lesson 10)
## Evidence and numbers
- "Over 400 enterprise customers" [00:00:40] (vendor; do not use)
- Example flow in the talk is illustrative; no measured results given.
## Against the course
- Lesson 15 step 8 says search when the data changes every day. Feig says the opposite for large sets across a platform that offers no search: copy it and keep it fresh with an age limit. Both hold; the lesson could name "the system gives only paged lookups" as a reason to copy.
- Lesson 10 treats connectors as the way in; this says connectors alone fail on questions that span many records.
## Usable material
- Prediction: "Which customers were upset last year?" with a ticket tool that returns 100 per call. What happens? (times out).
- Lever: age limit of the copy against how often the agent calls the live system.
- Non-code: customer support, sales renewal status; "upset" defined by surveys at one firm and tickets at another.
