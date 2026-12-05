# I've never seen anything scarier than an LLM with tool calls. — Erik Meijer aka @HeadinTheBox
- id: -CnA2lGfymY · url: https://www.youtube.com/watch?v=-CnA2lGfymY · date: unknown (meta.json has no date; mentions an event "yesterday" in 2026) · minutes: 21
- speaker / org: Erik Meijer, research scholar at Leibniz Labs (name written "Eric Meyer" in the auto-transcript)
- substance: 4 (one deep idea in plain form: let the model write a plan as data, check the plan, then run it; the type-theory part is not for the course)
- lessons: 20, 18
## Gist
A language model that only answers is limited to words. Giving it tools lets it change the world while it computes an answer, so safety shifts from "is the answer safe" to "are the actions safe". Words cannot be proven safe, since "safe" is not a mathematical property, which is why judge models are everywhere. Actions can be checked if you change what the model returns: not a result, and not a black-box plan, but a program (a plan written as data that can be inspected). A separate trusted runner checks the program and runs it. The model never runs its own loop.
## Ideas the course can use
- Two kinds of harm: bad words (a person must act on them to hurt anyone) versus bad actions (tools give the model "claws"). Tools turn safety from a debate into real danger. (→ lesson 20, 18)
- An agent defined as a model that wrecks its environment in a loop (a quote he credits to another engineer). A blunt definition that puts side effects first. (→ lesson 18)
- Plan first, run later: the model returns a plan in an inspectable form; a separate, trusted executor runs it after checks. "Air gap the agent loop from the agent." (→ lesson 18, 20)
- A plan that is an opaque block cannot be checked; a plan as a readable structure can be checked (what is read, what is sent, where private data flows) before anything happens. The checking is ordinary program analysis, such as tracking where private data goes ("taint"). (→ lesson 18, 20)
- Safety of words cannot be formalised, so a model judges it; safety of actions can. Put hard proofs where they are possible and judging where they are not. (→ lesson 18)
- Language models are weak at refusing when something sits between them and their goal: "if there's anything between the model's goal and where the model currently is, it will do everything it can to reach that goal". (→ lesson 20)
- Machine-readable plans need not be friendly to people since a machine writes, proves and consumes them. (→ NEW: plans as data)
## Evidence and numbers
- Dates he gives: public chat model on November 30, 2022; tool calls announced in June 2023 [00:03:31, 00:09:52] (fact candidates: start of chat models and of tool calling; speaker's dates, to be sourced)
- "Claude Code deleted one of my files" while he was distracted [00:01:39] (anecdote)
- No measured data. The approach is described as old (proof-carrying code from the 1990s) and "there on GitHub" from an academic group.
## Against the course
- A lesson that says "check each action as it happens" competes with his "check the whole plan before it runs". Both can hold; the plan-first view is stricter but needs a plan that does not depend on what tools return mid-run (not addressed in the talk). Do not present it as solved.
## Usable material
- PREDICTION: a model returns a black-box plan versus a readable plan; which one can a checker block before anything runs?
- DIAGNOSIS: an agent summarises mail and, while computing the summary, deletes files. First wrong place: the loop ran with side effects before any check.
- EXPLANATION: why can "is the answer safe" be judged but not proved, and "does this plan send private data out" be checked?
- Non-code: a campaign plan listing audience, message and send time, reviewed before any send.
