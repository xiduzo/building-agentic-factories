# From Signal to PR: Anatomy of a Self-Improving Agent - Jason Lopatecki, Arize
- id: 9HbzAWnKbo4 · url: https://www.youtube.com/watch?v=9HbzAWnKbo4 · date: unknown (not in meta) · minutes: 20
- speaker / org: Jason Lopatecki, founder, Arize (observability vendor)
- substance: 3
- lessons: 58, 51, 53, 44
## Gist
A background agent reads traces and logs from production on a schedule or on an error, pulls them as files next to the code, finds a cause, and opens an issue or a small fix. The owner's job moves "from responder to reviewer". The talk is a product pitch, but the loop (event, evidence, skills, sandbox, proposal) is clear, and he states honestly that bigger fixes still need a human to drive.

## Ideas the course can use
- Inverted loop: before, a human looks and an agent fixes; now an agent investigates first and a person wakes up to a ticket with evidence. The first move is a cold start with evidence, not always a fix. (→ lesson 44, 58)
- The bottleneck "is not the fix anymore": it is confidence that this is the right fix to push. (→ lesson 48, 49)
- Evidence on files: the agent pulls traces into the repo as files next to the code; "these harnesses are magical with files". Design the skill to find the right data first. Pointing a coding agent at raw data is not enough. (→ lesson 46, 45)
- Trigger types: periodic and event-based; the loop runs in a sandbox, not on a laptop. Get it working locally first, then move it to a schedule. (→ lesson 44, 52)
- Log and trace "ten times more" because humans no longer need to read it all; a machine reader can use the noise. (→ lesson 53)
- Customers will not let a vendor's cloud touch production, so the sandbox runs inside their own network. (→ lesson 52)
- Evals as data on the trace: a judge scores production traces online; each failure you find becomes a new check to catch it next time. They are "first generation": built for failures already seen. (→ lesson 51)
- Small fixes (one or two lines) are the ideal case; "the bigger it is the more likely a human's involved". (→ lesson 49)

## Evidence and numbers
- "traces and evals don't go away... you're going to trace 10 times more" [00:09:41] (speaker's prediction)
- Own first agent version "frankly sucked" two years ago [00:00:59]
- One real example: a stream-cancel error in the product's own assistant fixed with "a one or two line fix" [00:09:05] (single anecdote)
- Says a trading agent "unlikely to make you money" [00:11:23] (opinion)

## Against the course
- Lesson 58 ("unproven"): one fix anecdote, no rate of good fixes, no measure of bad ones. Consistent with "unproven".
- Lesson 51: evals are said to catch only failures you have already seen; fits lesson 50 (holdout) more than the claim that judges find new faults.

## Usable material
- Diagnosis: an agent stream crashes after repeated to-do updates; clue is in the trace path; the first wrong step is an unhandled cancel.
- Non-code: an invoice factory that logs every field decision so a nightly agent can investigate a duplicate payment (→ lesson 56).
- Prediction: if you log ten times more, who reads it? (a machine, not a person).
