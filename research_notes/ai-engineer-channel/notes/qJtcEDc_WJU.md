# Scheduled Agents, Dreaming and Q&A: Claude Managed Agents (Part 3 of 4) — Anthropic
- id: qJtcEDc_WJU · url: https://www.youtube.com/watch?v=qJtcEDc_WJU · date: not in metadata · minutes: 26
- speaker / org: Anthropic managed-agents team (demo plus audience Q&A)
- substance: 2
- lessons: 34, 36 (also 58, 52)
## Gist
A product demo and Q&A. A main agent dispatches one session per company; a "deployment" runs an agent on a schedule with starting messages and attached memory; a "dreaming" run reads the last 30 days of sessions and rewrites the memory store. Answers in Q&A repeat one theme: evaluate on your own tasks because what a harness needs changes with each model.
## Ideas the course can use
- Scheduled agent run: a saved agent definition plus a schedule plus starting messages plus attached resources; it creates a fresh session each time, while memory persists across sessions. (→ lesson 34, 43)
- Dreaming: sub-agents read old transcripts and ask whether the memory held what was needed, what went wrong more than once, and whether instructions should change; the demo found a gap in a skill and added a note to memory. (→ lesson 58)
- Do not trust a single session as the signal: nine sessions may say "wrong" and one "good"; check changes with your own evals. (→ lesson 51, 58)
- Human urge to constrain the agent (for example "three sub-agents is best") may hurt; as models improve, guard rails are removed and the model chooses the topology. A vendor opinion. (→ lesson 24)
- Thin harness versus thick skills is "constantly evolving"; the honest answer is to run evals again with each new model. (→ lesson 24, 13)
- Multi-tenant caution: bring-your-own-key loses observability; a workspace per tenant is the isolation unit; role-based access is a stated gap. (→ lesson 52)
## Evidence and numbers
- "10-hour sessions in production" seen [00:06:15] (vendor claim).
- "Customers were able to get a significant improvement on their evals" with dreaming, but it is "in research preview" [00:13:18-00:14:08] (no numbers).
## Against the course
- Lesson 24 is supported; lesson 58 says self-improvement is unproven: the speakers call dreaming experimental and cannot give numbers.
## Usable material
- Non-code: a weekly research memo agent run for a list of companies on the first of each month; what must persist between runs.
- Prediction: after a nightly memory-rewrite, run 2 beats run 1 only if what is true.
- Mostly a pitch; short note.
