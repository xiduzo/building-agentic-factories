# How to Generate Mergeable Code with a Context Engine — Peter Werry, Unblocked
- id: qdAkxLoYNI8 · url: https://www.youtube.com/watch?v=qdAkxLoYNI8 · date: unknown (meta empty) · minutes: 19
- speaker / org: Peter Werry, Unblocked (vendor of a context engine)
- substance: 2 (one good mental model, rest is a product demo)
- lessons: 46
## Gist
An agent is like an expert new hire who forgets everything at the start of each task, so it rediscovers how your organization builds, tests and decides. Access to a wiki is not understanding: agents search, find something plausible and stop. A "context engine" that gathers intent, past decisions and conventions up front costs a little more to set up but removes the compounding rework of wrong assumptions.
## Ideas the course can use
- "Agents are like new employees": they reset knowledge each task, so the factory must supply the tribal knowledge each time. (→ lesson 46)
- "Satisfaction of search" (radiology term): the agent finds one plausible answer and stops looking. Name for a failure mode of retrieval. (→ lesson 46, or NEW: diagnosis "agent stopped at first plausible hit")
- Access is not understanding: a wiki the agent can search does not tell it where the needed fact is, nor how pieces fit. (→ lesson 46)
- Putting everything in the window fails: too much for even a large window, and it distracts the agent; work needs task-specific context. (→ lesson 46)
- Iceberg: the agent sees code; it does not see intent, team conventions, past decisions, chat discussion, architecture rationale. (→ lesson 46)
- Humans stay accountable: "when you hit merge on a PR, you need to understand what it's doing", so the answer must show its sources so people can check and correct. (→ lesson 46)
- Context cost compounds: wrong assumptions early mean looping later; the benefit is not in the up-front cost of a short task. (→ lesson 46)
## Evidence and numbers
- "Agents are like new employees. they reset their knowledge every time you start a new task." [00:01:56]
- "they find something that they think is correct and then they stop" [00:04:36] (fact candidate: none, a claim not a measure)
- In his demo the plan with the engine cost "subdollar" and took about one minute; without it about two minutes and more cost [00:11:47]. A single demo, not a study.
- "the real value of a context engine is not like the upfront cost on these short tasks. It's the compounding effect." [00:12:19]
- Customer quote: "50% fewer tokens, faster triage, better answers." [00:17:45] (vendor quote; do not use as a fact without a source)
## Against the course
- None found. The maturity curve (autocomplete to "software factories" at stage eight) is a vendor framing; the course has no such ladder.
## Usable material
- Diagnosis: a plan that looks fine but ignores a past decision made in chat; the fault is the missing context at the start, not the model. Clues: review loops, rework.
- Non-code analogue: a new analyst who never saw last quarter's decision memo.
- Prediction: "Does adding the context raise or lower cost on a short task? On a ten-step task?" (answer: may be neutral on short, lower on long).
- Recall prompt: why is "the agent can search the wiki" not the same as "the agent understands the project"?
