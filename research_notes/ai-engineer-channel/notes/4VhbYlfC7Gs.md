# Malleable Evals: Why Are We Evaluating Adaptive Systems with Static Tests? — Vincent Koc, OpenClaw
- id: 4VhbYlfC7Gs · url: https://www.youtube.com/watch?v=4VhbYlfC7Gs · date: unknown (2026) · minutes: 15
- speaker / org: Vincent Koc, Comet / OpenClaw contributor
- substance: 2
- lessons: 51
## Gist
Static benchmarks and hand-made test sets treat AI apps as fixed software, but agents and their harnesses now change themselves and their users drift. Koc argues evals should become living, self-updating things driven by trace data, with the target stated as an end state. Mostly a conceptual talk with no demo or data; he says the work is unfinished.
## Ideas the course can use
- 80/20 view: about 80% of what an agent does is stable and defined; the other 20% keeps changing as users change, and that 20% "is what breaks your business". (→ lesson 51)
- When the customer base changes, questions change; traces can show this drift and trigger a change to the test set. (→ lesson 51)
- Always-on online evaluation instead of a one-off offline set; telemetry in the loop so a harness that sees errors and cost can self-correct. (→ lesson 51; → NEW: self-healing harness)
- Eval defined as an end state with a reward signal, not a list of examples; rubric-based grading like marking art. (→ lesson 51)
- "Eval calcification": static suites get harder to keep meaningful. (→ lesson 51)
- History of method: prompt engineering, context engineering (steps, tools make parts testable), then intent engineering. (→ lesson 51)
## Evidence and numbers
- none quotable; the 80/20 split is a rule of thumb, not a measurement.
## Against the course
- Pushes against a course that treats the test set as a fixed gate: he argues the set itself must move. Also says "evals are dead" is a joke with some truth, then argues the need grows. The risk: an eval that an agent edits can drift to what the agent already passes. The talk does not address that.
## Usable material
- Prediction: "Your user base changes. What happens to a fixed test set's score?" It stays high while real quality falls.
- Diagnosis hint: a stale test set. First wrong part: the dataset, not the agent.
- Vision only; no failure story.
