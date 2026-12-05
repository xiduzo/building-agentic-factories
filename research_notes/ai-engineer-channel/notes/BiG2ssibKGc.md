# Stop babysitting your agents... — Brandon Waselnuk, Unblocked
- id: BiG2ssibKGc · url: https://www.youtube.com/watch?v=BiG2ssibKGc · date: unknown (meta.json has no date; refers to a recent model launch "last night") · minutes: 19
- speaker / org: Brandon Waselnuk, Unblocked (sells a "context engine" for coding agents)
- substance: 3 (good vocabulary on why agents need curated, current, permission-aware context; the evidence is one internal comparison and a pitch)
- lessons: 19, 36 (also 16)
## Gist
An agent starts as a clever new hire with no knowledge of your company, and you become its "context engine" by correcting it again and again. That is babysitting. He names three myths (naive retrieval is enough, enough tool connections are enough, a big context window is enough) and three lessons from building a context engine: access is not understanding, conflicting sources must be settled, and cached good answers go stale.
## Ideas the course can use
- The new-hire frame: day one the agent knows nothing about your org; the cost of that is paid by the human who keeps pointing at files. (→ lesson 16, 19)
- Ladder of context: you are the context engine; then static curated files (rules files, docs); then a live engine that pulls from many systems at question time and returns a small, tuned packet. Static stores need upkeep and lack runtime data. (→ lesson 16)
- Access is not understanding: connecting tools gives pipes, not knowledge of what exists or what you do not know exists. In his test the agent with tool access only built something that compiled and passed checks, but a senior reviewer judged it wrong and harmful. (→ lesson 19, 36)
- "Satisfaction of search" (a radiology term): stopping at the first finding. An agent stops at the first matching pattern, so retrieval must be exhaustive for work that needs the right pattern. (→ lesson 16, NEW: why agents stop early)
- Conflicting sources: code on main versus a chat message saying it is wrong. A system must settle which wins (for instance by who said it); otherwise the agent just picks. "Not fully solved". (→ lesson 16)
- Permissions travel with context: a person's private chat may inform their own answer and must never appear in another person's. (→ lesson 20)
- Do not cache good answers: they go stale the moment the world changes, like docs. (→ lesson 16)
- Background agents need a source of answers that is a machine, or they stop and wait for a person ("am I allowed to use this tool?"). (→ lesson 19)
- Use the same engine at planning and at review. (→ lesson 36)
## Evidence and numbers
- A bigger window does not fix it: even at 1 million tokens an agent "can't reason over that much data" [00:06:29] (speaker's claim, no measurement)
- One task run twice, with and without the engine; the naive run missed a fallback path and "shipped bugs"; the engine run got only "a nitpick" from a senior engineer [00:11:03] (his own comparison, charts made by a model; weak as evidence)
- Customers with "20,000 members" [00:07:59]
## Against the course
- Lesson 16 (if it says more context or larger windows help) is nuanced: he argues curation and settling conflicts beat volume. Consistent with the course, not against it.
## Usable material
- DIAGNOSIS: a new integration compiles and passes tests but ignores a team's existing service and fallback. First wrong place: the agent was given tool access, not the knowledge that the service existed.
- DIAGNOSIS: two sources disagree (code and a chat message from the CTO) and the agent picks one at random.
- PREDICTION: a cached correct answer is reused next day; what happens when the system changed?
- Non-code: a new analyst who does not know which report template the firm uses.
