# How We Built an Agent That Improves Itself - Zubin Aysola, Weights & Biases
- id: XyV6bSMyq-I · url: https://www.youtube.com/watch?v=XyV6bSMyq-I · date: unknown · minutes: 17
- speaker / org: Zubin Aysola, senior software engineer, Weights & Biases (Weave)
- substance: 4
- lessons: 58, 31
## Gist
The team runs the same agent code offline and in production, and turns every production miss into an offline task. The agent then runs candidate variants against the task, scores them, and writes a fix. The speaker says agent, benchmark and configuration all change together, so measurement must be built with care.
## Ideas the course can use
- The flywheel: production trace becomes an offline eval task; run production version and candidate on it; score; ship the variant. "Every production miss, or every production goodness, becomes a task." (→ lesson 58)
- Agent, benchmark and configuration are "covariant": if the system changes, the measure moves too. Principled evals need a fixed reference. (→ lesson 31)
- No drift: the offline research code is byte-identical to production; a sync job runs every 4 hours. (→ lesson 31)
- Eval task = starting condition plus end condition in a config file. Three styles: one instruction, a simulated user persona over several turns, and tasks sorted by level and shown to the product team for review. (→ lesson 31)
- Two scores: absolute (did it pass) and relative (variant A that asks questions versus B that does not). (→ lesson 31)
- Variants are cheap config files; "better to run more experiments than fewer". (→ lesson 58)
- Human stays in the loop for thought: "doesn't absolve yourself of the thought behind how we want to make improvements". (→ lesson 58)
## Evidence and numbers
- "886 tasks" [00:11:45] (fact candidate: eval set size)
- "about 66% performance on some of the tasks" [~00:05:00] (fact candidate)
- "4-hour sync job" [00:06:03]
## Against the course
- none found; it supports self-improvement lessons but the agent edits its own prompt/skills, with a human reviewing.
## Usable material
- First-hand failure: "for a while the CI broke, we had the agent fix itself last night". Demo bug: a missing SDK call in the sandbox found from one production trace. Diagnosis step: eval environment differs from production, so a pass offline hides a miss online.
- Prediction: the offline and production versions drift by one skill; which score moves first?
