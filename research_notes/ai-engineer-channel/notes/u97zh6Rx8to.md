# Should This Merge? — Itamar Friedman, Qodo
- id: u97zh6Rx8to · url: https://www.youtube.com/watch?v=u97zh6Rx8to · date: n/a · minutes: 11
- speaker / org: Itamar Friedman, Qodo (AI code review)
- substance: 4
- lessons: 48, 30
## Gist
Review tools list findings, but humans still decide whether to merge. To automate that decision, estimate merge risk as three independent parts (blast radius, behavioural complexity, potential damage), give a short senior-reviewer explanation, and route changes into three lanes: auto-approve, human on the PR, human on the plan too.
## Ideas the course can use
- Findings answer "what is wrong"; merge risk answers "what could go wrong and can we undo it". Different questions. (→ lesson 48)
- Three orthogonal risk parts: potential damage (what is at stake: a shared transaction library vs docs), blast radius (reach: who and what is touched), behavioural complexity (not the same as size; concurrency, ordering). Orthogonal beats one number because you can act on each. (→ lesson 48)
- One-way vs two-way door: can you roll back? Database migration is one-way. (→ lesson 48, lesson on rollback)
- Explanation, not just a label: one sentence per part, a link to evidence, and a prompt that lets an agent lower the risk (same task, smaller blast radius). (→ lesson 48)
- Three lanes: low risk auto-approved (even 30% of PRs lifts throughput), medium needs a human on the PR, high also needs review of spec and plan. "Unknown" counts as high. (→ lesson 48, NEW: risk-routed review lanes)
- Score the work package, not only the PR; a PR whose siblings fail is waste. The goal is a system that knows when to call a human. (→ lesson 48)
- Do not let the coding agent score its own risk in the same session: bias toward agreeing, and the harness adds bias. (→ lesson 30)
## Evidence and numbers
- "30%" is an example lane size, not a measurement [00:06:50]. No data presented.
## Against the course
- Fits lesson 48. Nuance for any lesson that uses one risk score: speaker says use separate dimensions.
## Usable material
- Prediction/sort: three changes (docs typo, shared payments library, DB migration) into lanes.
- Non-code: a campaign to one customer vs the whole list = blast radius; a sent email vs a draft = one-way door.
- Explanation prompt: why is "medium risk" a poor label?
