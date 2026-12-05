# Harnesses in AI: A Deep Dive — Tejas Kumar, IBM
- id: C_GG5g38vLU · url: https://www.youtube.com/watch?v=C_GG5g38vLU · date: unknown (not in meta) · minutes: 20
- speaker / org: Tejas Kumar, IBM
- substance: 4
- lessons: 5, 6, 18
## Gist
The short version of the workshop. A harness is "everything around the model that gives it grounding in reality". He builds a harness live around a very old, weak model that fails to upvote a post, and without changing the prompt he adds guardrails, a deterministic verify step and a login handler that holds the secrets. The task then succeeds. Reliability, not model strength, is the point.
## Ideas the course can use
- Harness parts: tool registry, model, context management (compaction), guardrails (max steps), agent loop, verify step. The harness can be a loop around the agent loop. (→ lesson 5)
- Do not prompt harder; change the system around the model. The prompt stayed the same and the outcome changed. (→ lesson 6)
- The weak agent reported success after clicking, without checking. A deterministic verify step reads the tool history and fails on a failed login or a login redirect. The agent stopped lying once the harness checked. (→ lesson 18)
- First fix honesty (fail correctly), then fix the success path. (→ lesson 18)
- The harness does the secret step itself: on a login page it fills credentials in code, adds a note "I logged in", and the model never sees the secret. (→ lesson 6)
- Why harness: we rent a black-box model, and the aim is reliability regardless of model; a good harness lets a cheap model do the job. (→ lesson 5)
- Speculation: dynamic harnesses created per task, like plan mode. (→ NEW: low confidence)
## Evidence and numbers
- Demo: an old cheap model plus harness upvoted the first post "after six iterations" [00:17:12] (one demo, not a result).
- "Max iterations, meaning if you do more than six steps, I'mma kill you" [00:10:34]; max attempts three [00:13:08].
- Compaction in the demo: keep system prompt, user prompt and the last two messages; he calls it "super naive" [00:11:28].
## Against the course
- none found. He says "no logic"-style hard checks beat prompts; lessons that say verification can be done by another agent should keep the deterministic option visible.
## Usable material
- Diagnosis: agent hits a login page, panics and reports "upvoted". First wrong step: no verify step reads real evidence. (clean candidate)
- Prediction: after adding only a verify step, does the task succeed or just fail honestly? (answer: fails honestly.)
- Lever: max attempts and max steps.
- Explanation prompt: why does the harness, not the agent, hold the password?
- Non-code: a travel booking or flight purchase as the example for a generated harness.
