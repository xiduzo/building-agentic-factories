# The Coherence Trap: Why LLMs Feel Smart (But Aren't Thinking) — Travis Frisinger
- id: u825uxb7LnA · url: https://www.youtube.com/watch?v=u825uxb7LnA · date: unknown (not in meta) · minutes: 21
- speaker / org: Travis Frisinger, technical director (AI), consultancy
- substance: 2 (a personal theory told as a story; the loop is useful, the mechanism claims are loose)
- lessons: 2
## Gist
The speaker says models are coherent, not intelligent: they build output from context rather than retrieve facts. From his own experiments he draws a four-step working loop (frame, generate, judge, iterate) and advice to ground the model with retrieved text, keep chains short and treat tone drift as a warning sign.
## Ideas the course can use
- Frame, generate, judge, iterate (the long version adds validate): most people "fall off" at judge. Matches a factory's check step. (→ lesson 2 as a hook; also a loop lesson later, → NEW: the human judge step)
- Hallucination as pattern completion: the model fills gaps when context does not hold enough to stop it. Fix is more relevant context, not a stern prompt. (→ lesson 2)
- Retrieved text as "anchors" that pull the answer toward the right thing; dense, relevant context works like gravity. (→ lesson 2)
- Watch for early breakdown signs (tone, structure, flow): they show the model losing its grip on context, so debug that part. (→ lesson 2, → diagnosis idea)
- Long reasoning chains break coherence; keep chains modular and restate context at each step. (→ NEW: chain length and restating context)
- Three layers: model, execution (tools, retrieval), conversation where human intent enters. (→ lesson 2)
## Evidence and numbers
- "Frame it up, generate some responses, evaluate those responses, and continue to prompt and nudge" [00:10:42] (fact candidate: none; his own method)
- Coherence has four properties: relevant, consistent, stable, emergent [00:12:21]
- 21-page case study of his own chat history; cat-metal album reached "over 3,000 views" in a month [00:07:08] (anecdote only)
- Claims about superposition and tracing research are second-hand and loosely stated; do not reuse as fact.
## Against the course
- Lesson 2 (window as attention budget): none directly. The "force vector in latent space" and "mirror" language is metaphor the course should avoid (see design feedback on literal metaphors). Statements such as a model diagnosing disease "never trained" for it are unsupported in the talk.
## Usable material
- Explanation prompt: "Why does a model hallucinate when the window lacks the fact? Write it in your own words."
- Diagnosis idea: tone and terminology slowly change over ten turns; where did context stop anchoring the model?
- Recall: judge is the step people skip.
