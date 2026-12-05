# Giving AI Agents Memory That Learns — Jake Broekhuizen, LangChain
- id: KGFyOtl5ktI · url: https://www.youtube.com/watch?v=KGFyOtl5ktI · date: 2026-11 (approx) · minutes: 16
- speaker / org: Jake Broekhuizen, LangChain Labs
- substance: 4 (a clean loop and a first-hand failure story with a regulated-sector agent)
- lessons: 16, 31
## Gist
Teams observe agents well but rarely turn traces into lessons for the next run. A trace is only evidence; it becomes memory when a lesson is written into durable context that the agent reads next time. He gives a loop (capture, analyse, update), a three-way split of memory kinds, and three design cautions.
## Ideas the course can use
- Trace versus memory: a log tells you what happened; memory is "the durable context an agent references that guides future runs". (→ 16, 31)
- Three kinds: what it knows (facts, preferences), what it has experienced (past examples, patterns), how it should behave (instructions, skills, rules). He says most visible gains come from the third. (→ 16)
- Working memory (this run) versus long-term memory; a read-write cycle: read relevant context in, run, produce trace, filter, write back. Background updating is called "sleep-time compute". (→ 16)
- Filter step: most traces should stay as history, some become test sets, "a small subset" changes memory. Writing everything makes the agent worse at reasoning. (→ 16, 31)
- Gotcha: a long-running agent that cached its context at start did not see the memory update, so behaviour did not change. He lost time to this. (→ 16, 45)
- Self-update versus review: tone and policy rules drive a large share of behaviour, so changes there need a human review before they go live. (→ 16, 53)
## Evidence and numbers
- "about 75% of the behavior of my agent" driven by instructions, policies and tone guidelines [00:14:54] (rough opinion, not a measurement).
## Against the course
- Nuance for lesson 16 if it presents memory as notes the agent writes for itself: here the write path for rules is gated and reviewed, and the writer is a separate analysis step, not the working agent.
## Usable material
- Failure story, usable as a diagnosis: a budgeting assistant for a regulated bank drifted from advisory ("users in your situation generally set a cap") to directive ("cancel some subscriptions and move money to savings"). Fix was a rule change in its instructions, found by a person reading traces. First wrong step: the tone rule was loose; the drift was seen only by manual review.
- Diagnosis: memory updated, behaviour unchanged, because the run held a cached copy of the old rules.
- Non-code: a campaign agent whose tone slips from helpful to pushy; a lesson-plan agent that drifts from the reading level.
- Explanation prompt: why should most of a run's trace not become memory?
