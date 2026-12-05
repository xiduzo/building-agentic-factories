# No Vibes Allowed: Solving Hard Problems in Complex Codebases – Dex Horthy, HumanLayer
- id: rmvDxxNubIg · url: https://www.youtube.com/watch?v=rmvDxxNubIg · date: unknown (not in meta) · minutes: 21
- speaker / org: Dex Horthy, HumanLayer
- substance: 5
- lessons: 29, 25, 16 (also 15, 17, 48)
## Gist
Agents do poorly in old, large code bases when the context is noisy. His team's answer is to build the whole workflow around keeping the context small and correct: research, plan, implement, with a compact written file between each step. The human reads the research and the plan, because an error there multiplies, and the plan is also how the team stays aligned.
## Ideas the course can use
- Only what is in the context steers the next step; optimise for correctness, completeness, size and trajectory. Worst to best: wrong information, missing information, noise. (→ lesson 2, 15)
- Trajectory: after repeated corrections the history shows "wrong, scolded, wrong", which makes more error likely. Start over with a fresh context and a better prompt. (→ lesson 16)
- "Dumb zone": quality drops as the window fills, about 40% as a rough guide, depends on the task. Many tool outputs put you there at once. (→ lesson 2, 16)
- Intentional compaction: ask the agent to write what matters (exact files and line numbers) to a file the human can check, and start a new session from it. (→ lesson 16)
- Sub-agents are for controlling context, not for acting out roles; send one to search and return a short answer. (→ lesson 17)
- Onboarding files go stale: "the amount of lies" per place is highest in docs, then comments, lowest in code. Prefer research made on demand from the code ("compressing truth"). (→ lesson 25, → NEW: docs age, code does not lie)
- Plan as compression of intent; a bad plan line can become a hundred bad lines of code, a bad research line sends everything wrong. Move human effort to the highest-leverage step. (→ lesson 29)
- Code review's job is mental alignment: the team knows how the system changes and why; plans and prompt history can carry this. (→ lesson 29, 48)
- Plan length trades reliability against readability: find the sweet spot. (→ lesson 25, 29)
- Effort scales with task: a button colour needs no plan; a multi-repo feature needs research and a plan. (→ lesson 29)
- "Do not outsource the thinking": when the real task needed a design decision, the team threw out plans and went back to the whiteboard. (→ lesson 29)
## Evidence and numbers
- "about 40%" of a roughly 168,000-token window is where returns start to drop [00:05:35] (fact candidate; he says it varies).
- Team of three, eight weeks to rewire; 2 to 3x throughput [00:01:53] (own claim).
- 35,000 lines in about 7 hours in a 300,000-line Rust code base; the owner estimated one to two weeks [00:09:09] (anecdote; part of it generated code).
- Study he cites: 100,000 developers, much rework and churn on complex or old code [00:00:48] (second-hand).
## Against the course
- Lesson 29 and 48 match. Nuance for lesson 29: he reads plans AND all code still gets reviewed; "spec-driven development" is called a diffused term.
## Usable material
- Diagnosis: a long session where each correction piles on; the first wrong point is the first wrong research claim, not the last bad edit.
- Prediction: a 5-million-line repo, all docs loaded at the start; what happens to later tool calls?
- Non-code: a research summary of a policy file set, handed to a fresh agent, with line references.
