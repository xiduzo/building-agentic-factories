# Does Code Quality Still Matter? It Depends on This
- id: bU5gDVyu_28 · url: https://www.youtube.com/watch?v=bU5gDVyu_28 · date: unknown (meta empty) · minutes: 16
- speaker / org: Max Kanat-Alexander, Capital One
- substance: 5 (a lesson-grade framework with a clear answer)
- lessons: 46, 48, 44, 26
## Gist
Software success rests on two things: understanding the system, and acting on that understanding. Code quality exists to keep a system understandable, because structure lets you describe a part when you cannot describe the whole. Whether it matters depends on how disposable the software is. Rigor is a cost, so make it cheaper.
## Ideas the course can use
- Two understandings: what the system actually does (not what a doc says), and how to change it safely. Tests, debuggers, observability and evals all serve these. (→ lesson 48)
- Two risks of any change: a problem now, and a harder future change. They feed each other and compound non-linearly. (→ lesson 48; → NEW: why speed alone fails)
- Four dials for disposable versus durable: consequences of failure, cost of replacement, dependencies, cost of maintenance. All low means disposable; all high means durable. (→ NEW: how much rigor does this work need? A lever lesson.)
- Make work more disposable on purpose: isolated environments with no real data, no inbound calls from production, an old backup system, narrow scope. (→ lesson 22, lesson 46)
- Lower the cost of rigor: standardize to remove options, "inward flow tooling" that runs without a choice, fast deterministic tests, in-memory fakes, lint at maximum strictness. (→ lesson 44, lesson 46)
- Cheap rigor makes a wrong estimate cheap to fix: disposable that turns durable. (→ lesson 44)
## Evidence and numbers
- "Everything we have ever done in the field of code quality is exclusively and only for these two things." [00:01:48] (claim)
- "I believe the absolute amount of durable software in the world will increase" [00:11:34]
- "For disposable software, no. For durable software, yes." [00:15:59]
- A party planner for one party, then thrown away [00:09:01] (example)
## Against the course
- If any lesson says quality gates always apply, this talk nuances it: rigor should match disposability. Check lesson 44 and 48 wording; I did not find a lesson that says "always".
## Usable material
- Lever idea: four dials (consequences, replacement cost, dependencies, maintenance) set the rigor needed; the learner sets them for a one-off party plan versus a payroll report. Works for non-code: a one-off slide versus a published policy.
- Prediction: "A team turns lint to maximum on a new project, not an old one. Why is that cheap?"
- Recall: "Name two ways a change raises future risk."
