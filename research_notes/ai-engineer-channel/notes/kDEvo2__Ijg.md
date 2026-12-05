# From Copilot to Colleague: Trustworthy Agents for High-Stakes - Joel Hron, CTO Thomson Reuters
- id: kDEvo2__Ijg · url: https://www.youtube.com/watch?v=kDEvo2__Ijg · date: n/a · minutes: 19
- speaker / org: Joel Hron, CTO, Thomson Reuters (legal, tax, audit software)
- substance: 4
- lessons: 49, 53
## Gist
Agency is a set of dials, not a switch. Evaluation is the hardest part: trust usually means determinism, which these systems lack, and even trained lawyers rate the same answers differently a week later. Old software with tuned domain logic becomes a set of tools for agents. Build the whole system first rather than a minimal one. Two demos, tax return and legal research.
## Ideas the course can use
- Four agency dials: autonomy (one discrete task up to self-planning, replanning work), context (model knowledge, one source, several sources it must weigh, even changing the data's schema), memory (stateless, shared across steps, persistent across sessions), coordination (one atomic task, tool delegation, agents collaborating). Set per use case by risk and user tolerance. (→ lesson 49, 53)
- Trust expects determinism; the system is not deterministic. (→ lesson 51)
- Experts' own ratings swing: same people, same questions, a week later, 10+ percent accuracy swing; expert time is expensive when you iterate weekly. (→ lesson 51)
- With more agency, citing sources and finding where a run drifted get harder; guardrails need deep expert knowledge. Use preference as a north star plus rubrics for climbing components. (→ lesson 51)
- Legacy software is an asset: decompose its engines (tax engine with its validation engine, litigation search, citation check) into tools; the agent can inspect errors from the validator and loop. (→ lesson 53; NEW: existing systems as agent tools)
- Do not over-index on "minimal": building the whole system showed which parts needed work and which the agent healed. (→ lesson 53; nuance for MVP thinking)
- Agent writes notes to itself during research then merges into a report with hard links to real sources and risk flags. (→ lesson 49)
- Differentiation: ask what assets nobody else has (experts, content). (→ lesson 53)
## Evidence and numbers
- "10 plus percent swings in accuracy by the same people on the same questions" [00:08:13] (fact candidate, speaker's internal observation)
- 4,500 domain experts, over 1.5 TB proprietary content (company facts, not lesson-grade)
## Against the course
- Nuance to any lesson promoting a small first version: the speaker says building the whole system first taught more. Otherwise consistent.
## Usable material
- Non-code, strong: tax return from W2 and 1099 with a validator the agent can query; legal research with citation checking.
- Diagnosis: lawyers' accuracy ratings differ a week apart; first wrong point: the reference standard for the eval.
- Prediction/lever: four dials set for an exploratory task vs a filing task.
