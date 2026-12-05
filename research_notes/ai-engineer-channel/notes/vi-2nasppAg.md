# Make your own event-sourced agent harness using stream processors — Jonas Templestein, Iterate
- id: vi-2nasppAg · url: https://www.youtube.com/watch?v=vi-2nasppAg · date: not in metadata · minutes: 64
- speaker / org: Jonas Templestein and Misha, Iterate
- substance: 3
- lessons: 33, 45 (also 23, 18)
## Gist
A workshop that mostly failed to run live (broken laptop, unfinished SDK), so the speaker explains the idea instead. Build an agent as a stream processor over one append-only event log: everything that happens, including errors and model chunks, is an event; state is derived by a pure reducer; side effects run only after an event is appended. The speaker calls it a proof of concept and asks whether it is "dumb or cool".
## Ideas the course can use
- One log, everything an event: user input, model chunks, errors, schedules, pauses. Debugging becomes reading the log. (→ lesson 45)
- Split "update state from events" (pure, replayable) from "do something in the world" (side effect). Reason: after a sleep or crash, 100 events arrive; the agent must catch up to the end state first and then decide, not repeat 100 model calls. (→ lesson 45, 33)
- State is only what you need to act: model name, system prompt, history; add compaction-in-progress or tool-in-progress as new small pieces. (→ lesson 33)
- Circuit breaker: if more than about 100 events arrive in one second, pause the stream until a person resumes. Pausing is itself an event. A loop of two plugins answering each other is the named risk. (→ lesson 34, 18)
- Idempotency key so a repeated webhook does not append twice. (→ lesson 45)
- A sub-agent as a child path on the same log: write to it, wait for its result event. (→ lesson 17, 39)
- Against "before hooks": a hook that blocks the agent can wreck caching and cost. Prefer "wait up to 200 ms for a safety check or extra context, then go on anyway"; the system should be eventually consistent. (→ lesson 23)
- Invalid input is not rejected silently; it is recorded as an error event. (→ lesson 45)
- Secrets stay outside the stream; the proxy adds the key to the request. (→ lesson 52)
## Evidence and numbers
- "More than 100 events in a second ... circuit break" [00:12:21] (design choice, not evidence).
- The service was made "over last week" and is not a launched product [00:03:24, 00:16:10]; "None of what we're doing today is safe" [00:03:24].
## Against the course
- None found. Weak evidence: the demo did not run, so claims about ease are untested. Note lesson 33 chain-of-windows can be framed as replay of one log.
## Usable material
- Diagnosis: a laptop sleeps, 100 queued events wake the agent, which sends 100 model calls. First wrong: side effects placed inside the state update.
- Prediction: two helper plugins each reply to the other's message; what stops it?
- Non-code: an insurance claim line where every step writes an event; replay shows who changed what.
