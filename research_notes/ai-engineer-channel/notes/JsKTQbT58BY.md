# The Cure for the Vibe Coding Hangover — Corey J. Gallon, Rexmore
- id: JsKTQbT58BY · url: https://www.youtube.com/watch?v=JsKTQbT58BY · date: unknown (not in meta) · minutes: 57
- speaker / org: Corey J. Gallon, runs an AI-native holding company (Rexmore)
- substance: 4
- lessons: 28, 48 (also 25, 16, 29)
## Gist
Vibe coding feels fast, then you cannot maintain what you built. The cure is a framework of ten principles, a two-phase process (plan, then implement one small feature at a time) and four tools. The human is the architect; the agent implements specifications; each feature is small, has its tests defined first, and is committed as a checkpoint.
## Ideas the course can use
- Hangover: the app works on day one, but you cannot change it because you do not understand it. (→ lesson 28, 48)
- Architect and implementer: you own architecture, interfaces and intent; the agent does typing and patterns. "Delegate the doing and not the thinking." (→ lesson 48)
- A specification differs from a prompt: structured requirements, interfaces and acceptance criteria, not magic words. "Write the blueprint, not the prompt." (→ lesson 25)
- Define done before building: executable tests and observable success give the agent a stop condition and feedback. (→ lesson 25, 28)
- Atomic work units: split until a task fits one session; agents that must decompose at build time make architecture choices on the fly. (→ lesson 25, 34)
- Plan chain: vision, feature list, specs, dependency matrix, phased plan. Dependencies are binary (needs it or not); cycles are removed by checking, rewriting contracts, or splitting. Phase = depth in the dependency graph. (→ lesson 25, → NEW: dependency order of work items)
- Spec in three refinements: plain words, logic flow, formal interface; same for tests (scenarios, given-when-then, test code). (→ lesson 25)
- Multi-sensory check: tests say what failed; screen, logs and interaction say why. Tests can pass while the screen is broken or logs fill with errors. (→ lesson 30, 27)
- Curated context package per feature, not the whole plan. State lives in documents, not in chat history. (→ lesson 16)
- One feature at a time, then commit as a checkpoint; "no 20% implementation", only done or not. (→ lesson 34)
- Make it work, then right, then fast, as real use shows what matters. (→ lesson 34)
## Evidence and numbers
- None. The talk names apps built (law-firm support, appliance monitoring) with no results [00:04:37]; claims such as "week three is dramatically faster" [00:06:41] are assertions.
## Against the course
- Lesson 29 says review the plan, not the diff; this talk agrees but keeps the human on every decision in planning and on studying each feature, which is heavy. Lesson 48 may want a note on the cost of that (review time grows with each feature).
## Usable material
- Non-code analog: a campaign plan split into atomic pieces ordered by dependency (brief, audience, message, assets, schedule); a cycle shows two items each waiting for the other.
- Prediction: "Tests pass, the page renders blank. Which check was missing?"
- Explanation prompt: why is a spec not just a long prompt?
- Long (57 minutes) and mostly process description; evidence is thin.
