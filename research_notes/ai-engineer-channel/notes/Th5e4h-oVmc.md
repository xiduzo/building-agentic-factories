# Real AI Agents Need Planning, Not Just Prompting - Yuval Belfer
- id: Th5e4h-oVmc · url: https://www.youtube.com/watch?v=Th5e4h-oVmc · date: not in metadata · minutes: 8
- speaker / org: Yuval Belfer, AI21 Labs
- substance: 3
- lessons: 35, 8 (also 29, 30, 47)
## Gist
Putting all context, constraints and requirements into one prompt does not make a model follow instructions. A planner splits the request into parts that are easier to check, and an execution engine runs the steps, drops weak candidates, and keeps the best. It costs more time and money for higher quality. The speaker ends with "start simple": use the heavier machinery only when the task is complex. Partly a product pitch.
## Ideas the course can use
- Separate the context, the task and the requirements, so each requirement can be validated one by one, instead of one big prompt. (→ lesson 25, 35)
- Planning is working out the steps to reach a goal; it pays for complex tasks that need parallel work and explanations. A step-by-step "think, act, observe" loop has no look-ahead and gives thoughts but not a reason for the path. (→ lesson 35, 8)
- Dynamic planning: during the run, ask whether the plan is still good and re-plan. (→ lesson 35, 34)
- An execution engine reads the dependencies between steps; steps with no dependency run in parallel. (→ lesson 37, 35)
- Try several candidates at each step, drop those that look poor, continue with the promising ones within a budget, validate, then reduce to the best or a merge. (→ lesson 30, 47)
- The planner picks a path using expected cost, delay and chance of success. (→ lesson 47)
- Order of effort: smaller model first; a model plus tools; a think-act loop; only then a planner and engine. (→ lesson 8, 24)
- "Agent or workflow, who cares": the label matters less than whether it works. (→ lesson 6, 8)
## Evidence and numbers
- Charts shown for an instruction-following benchmark and an internal set built from customer data: scores rose with the planner "using GPT-4o or Claude Sonnet 3.5" [00:06:29]; no numbers are spoken. Cost: "a little bit more runtime and more money" (not usable as a number; vendor).
## Against the course
- Lesson 35 may treat planning as a plus. The speaker says start simple and plan only when the task needs it. Same direction, stronger caveat.
## Usable material
- Non-code: a press release with 10 rules (length, tone, brand mentions). Check each rule separately and keep the best of several drafts instead of one long prompt.
- Prediction: five drafts, each rule checked; does quality rise, and what rises with it (cost, time)?
- Lever: number of candidates per step against quality and cost.
