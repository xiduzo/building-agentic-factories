# We Kept Rebuilding Our AI Agent. Here's What Survived - Fuad Ali, Arize AI
- id: YIhvrvHtonk · url: https://www.youtube.com/watch?v=YIhvrvHtonk · date: unknown (AI Engineer, 2026) · minutes: 20
- speaker / org: Fuad Ali, product, Arize AI
- substance: 4
- lessons: 24, 31, 16, 17, 13, 7
## Gist
Two years of rebuilding one in-product agent. The model changed on its own schedule; what the team rebuilt was harness code, and they use no framework. Over time they moved the plan, the stop rule and memory out of the model and into the harness, replaced ten specialist agents with one agent that loads skills, and kept the plain things: tracing, code for math, golden datasets in CI.
## Ideas the course can use
- Plan ownership: a to-do tool the model maintained made it spend its calls ticking boxes and lose focus. The harness moved to hold the plan, render it into each model call, and check completion. (→ 24, → 35)
- "What ends the turn": text without a tool call did not mean done and broke on some models. Now an explicit finish call bounces back (up to three times) if plan items are open; a warning one step before the time limit; then a forced finish. (→ 7)
- Big tool result: keep a pointer and a short note, let the agent search it with code; checkpoint written by the model, old text dropped; fixed token budget for history. (→ 16, → 15)
- Memory: one markdown file per user, capped at 8,000 characters, written by a background job after the session. Beat vector stores, episodic stores and a graph, and a person can audit it. (→ 16, → 53)
- Ten page-specific specialist agents were rolled back to one agent that loads skills and tools on demand. (→ 13, → 17)
- Default to a fast, good-enough model and spend the effort on the harness; some features need no loop, one small-model call. (→ 4, → 8)
- Bugs rarely show as errors: status "ok" with 43 identical tool calls in one turn. Count and read; a trace-reading agent finds retry loops. (→ 31)
- Production sessions become the regression set; judges need human gold labels; speed versus quality stays a human call. (→ 31, → 51)
- Six things that survived: tracing, math and data in code, golden datasets in CI, errors with an obvious fix, streaming and persistent state, skills. (→ 24)
## Evidence and numbers
- First prototype (late 2023): "about 50% hallucination, 50% something useful" (staff engineer quote) [00:03:08] (fact candidate: early agents were unreliable; single anecdote)
- Timeline: tool-calling loop plus to-do rewrite in August 2025; relaunch February 2026; one merged agent in June [00:04:09 to 00:05:09]
- "227 seconds is way too long" as example of a latency judgment [00:16:47]
## Against the course
- Lesson 24 ("every harness part is a guess") is backed strongly. Slight nuance for lesson 17: here the single agent with skills beat many specialists, for this product.
## Usable material
- Diagnosis: an agent answers "done" in text while two plan items are open; first wrong step: the harness accepted prose as a stop signal.
- Diagnosis: status ok, 43 identical tool calls.
- Non-code analogue: chores list and "desk with books" for context.
- Explanation prompt: why move the plan out of the model and into the harness?
