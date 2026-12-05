# Building durable Agents with Workflow DevKit & AI SDK
- id: kmV-qg4uoNI · url: https://www.youtube.com/watch?v=kmV-qg4uoNI · date: unknown (meta empty) · minutes: 70
- speaker / org: Peter Wielander, Vercel
- substance: 2 for the course (a library workshop; a few good Q&A points)
- lessons: 45
## Gist
A live workshop that turns a coding agent into a durable one with a library. The loop becomes a workflow, and each model call and tool call becomes a step whose input and output are saved. The talk is mostly code; the general ideas sit in the explanation and the Q&A.
## Ideas the course can use
- Split a run in two parts: an orchestration layer (the loop) that must be deterministic, and steps that do the work with side effects. Steps are cached and retried; the loop is replayed. (→ lesson 45, replay step)
- "Sleep" and "wait for a webhook" are steps that suspend the whole run. Nothing runs while it waits, for days if needed. (→ lesson 45)
- The output stream belongs to the run, not to the request. A user who reconnects resumes the stream. (→ NEW: a session that outlives a connection)
- Each deploy is its own version. A run that lasts a week stays on its version; upgrading needs a check that step signatures match, or cancel and rerun. (→ NEW: changing code under a running run)
- Failures in steps: retry by default, but an error type can say "do not retry, ask a human". (→ lesson 45)
- Timeouts bind a step, so split a long step in two. (→ lesson 34)
## Evidence and numbers
- "the orchestration layer needs to be deterministic. So it can be rerun" [00:12:20] (supports: replay needs determinism)
- "a workflow could wait for a week and not consume any resources" [00:28:10]
- "more than 1 million workflows have been run on ... a day" [01:00:03] (vendor claim, garbled audio; do not use)
- "for steps, it can have side effects. That's sort of the point" [00:58:31]; the engineer must make steps rerunnable [00:58:32]
## Against the course
- None found. It confirms that a log is not a guard: the library saves results but leaves idempotent steps to the author (matches lesson 45 step 6).
## Usable material
- Prediction: "A run waits three days for approval and the deployment changes twice. Which code finishes the run?"
- Weak source otherwise; skip for new lessons.
