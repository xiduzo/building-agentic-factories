# Building Context-Aware Reasoning Applications with LangChain and LangSmith - Harrison Chase
- id: cwjs1WAG9CM · url: https://www.youtube.com/watch?v=cwjs1WAG9CM · date: 2023 (early; says "this could be irrelevant in three months") · minutes: 19
- speaker / org: Harrison Chase, LangChain
- substance: 3
- lessons: 6, 8
## Gist
An early ladder of "cognitive architectures": plain code, one model call, a chain, a router, a loop (a state machine with plan, execute, validate), and a fully autonomous agent. He lists four ways to give context (instructions, examples, retrieval, fine-tuning) and the engineering problems that follow: orchestration, data, prompts, evaluation, collaboration. Old (2023), but the ladder is clean.
## Ideas the course can use
- Ladder: code, one call (model decides the output), chain (steps known), router (model decides the step; no cycles), loop (cycles; model may end the loop), autonomous agent (action set not fixed, scaffolding removed). Each rung gives the model more control. (→ lesson 8)
- Chains give control over the sequence; agents react to the unexpected. Neither is "better". (→ lesson 8)
- Four kinds of context: instructions (an employee handbook), examples (best for tone and output format), retrieval (an open-book test), weight updates. (→ lesson 6)
- Plan, execute, validate as explicit states versus an agent that does all three implicitly. (→ lesson 8)
- Look at the full formatted prompt at any step, not only the first call: system text, examples, retrieved data, history and past steps. Debugging from the middle is hard. (→ lesson 6)
- Evaluation is hard for two reasons: no data set at the start (zero-shot gets an MVP without one) and weak metrics for open text. Build the set from hand labels, production traffic, or model-made cases; use model-assisted grading; watch direct and indirect user feedback. "Vibe check" is still the way to build intuition. (→ lesson 8)
- Collaboration: data engineers bring context; domain experts and product people often write the prompt that says what the app should do. (→ NEW: who owns the spec)
## Evidence and numbers
- none that are measured. Dated claims about "this year" models.
## Against the course
- 2023 view; tools and loops have moved on. Treating the router as having no cycles is a useful but narrow line; check lesson 8 uses the same rung names.
## Usable material
- Prediction: where on the ladder does a task with a known sequence belong (chain). No failure stories.
