# Building Great Agent Skills: The Missing Manual
- id: UNzCG3lw6O0 · url: https://www.youtube.com/watch?v=UNzCG3lw6O0 · date: unknown (2026) · minutes: 21
- speaker / org: Matt Pocock (AI Hero); refers to "Matt Pocock skills" as his own repo; recorded remotely
- substance: 5
- lessons: 13, 14
## Gist
"Skill hell": many free skills, no shared way to tell good from bad. He offers a checklist: trigger (who invokes it), structure (steps and reference), steering (leading words, effort per step), pruning (duplication, sediment, no-ops). The aim is a small skill whose text visibly changes the agent's behaviour.
## Ideas the course can use
- Two ways in: user-invoked (no description in context, the person types a command) or model-invoked (a short description always sits in context). Costs differ: model-invoked adds context load and unpredictability ("the model may just choose not to follow it"), user-invoked adds cognitive load for the person. Neither is free. (→ lesson 13)
- A description is a "context pointer". (→ lesson 13)
- A skill = steps plus reference. Write steps first, then the reference those steps need. (→ lesson 14)
- Keep the main file small; reference used on only one branch moves to a separate file behind a pointer. (→ lesson 13)
- Leading words: one dense, well-known term repeated through the skill ("vertical slice") makes the model echo it in its own reasoning and changes behaviour; check by reading the reasoning trace. Agents otherwise code layer by layer. (→ lesson 14, 12)
- Legwork per step: in plan mode "ask clarifying questions" gets too little effort because the agent sees the end goal. Split into two skills so the agent sees one step at a time and hides the future goal. (→ lesson 14, NEW: hide the next step to deepen this one)
- Pruning: duplication (one source of truth), sediment (shared file everybody adds to, nobody deletes), no-ops (text that changes nothing). Test: delete the paragraph; if behaviour stays the same, it was a no-op. (→ lesson 14, 31)
- Human checkpoint inside a skill (confirm the test boundaries with the person before writing the requirements). (→ lesson 14)
## Evidence and numbers
- No numbers. Claims are from the speaker's practice with his own repo.
## Against the course
- Lesson 13 / 14 probably favour model-chosen skills as the normal case. This argues for user-invoked skills to remove a class of unpredictability and avoid evals for triggering. Add as a trade-off.
- The "delete test" runs against the common habit of writing exhaustive instructions; lesson 12 could use it.
## Usable material
- DIAGNOSIS (first-hand pattern): agent given a big task builds the database, then schemas, then endpoints, then the front end, and nothing works until the end. Fault: the skill did not steer toward a thin end-to-end slice. Clue: reasoning trace never mentions a slice.
- DIAGNOSIS: plan mode asks two questions then writes the plan. Fault: the plan step is visible at step one so effort drains toward it.
- Prediction: "A paragraph in a skill tells the agent to write long commit messages. You delete it. What changes?" (probably nothing: a no-op)
- Explanation prompt: why does saying "vertical slice" work better than "do not code layer by layer"?
