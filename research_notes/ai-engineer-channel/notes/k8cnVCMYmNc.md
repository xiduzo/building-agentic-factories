# OpenAI + @Temporalio : Building Durable, Production Ready Agents - Cornelia Davis, Temporal
- id: k8cnVCMYmNc · url: https://www.youtube.com/watch?v=k8cnVCMYmNc · date: not in metadata · minutes: 78
- speaker / org: Cornelia Davis, Temporal (with Johan from Temporal answering)
- substance: 3
- lessons: 33, 45 (also 36, 6, 39)
## Gist
A vendor workshop on durable execution. Write the agent loop as plain code; a backing service records every model call and tool result, retries failures, and replays the record after a crash so a restarted worker carries on without paying for the same model calls again. A live demo kills the worker mid-run and restarts it. The general idea is useful; the product detail is not.
## Ideas the course can use
- "Program the happy path": the runtime handles rate limits, a down service and a crashed process. (→ lesson 45)
- Two kinds of step: a unit of work that can fail or is costly to redo (record its result), and the flow that strings them together. Retries and their limits (backoff, max tries, max wait) are settings, not code. (→ lesson 44, 45)
- Replay from the recorded history: kill the process, restart, it reconstructs state and continues; completed model calls are not repeated. (→ lesson 45)
- Retries need idempotent steps: if no reply came back, the runtime cannot tell whether the step ran, so it tries again. The vendor has "no silver bullet", only education. (→ lesson 45, 9)
- Human-in-the-loop wait: the process can be dropped from memory for days and rebuilt when the person answers; you think of the process as logical, not physical. (→ lesson 36)
- A fixed loop where the model decides the flow: agent = model chooses the flow (the speaker's definition). Tools swapped without changing the loop. (→ lesson 8, 6)
- Handoff is not a second loop: the single loop changes persona by switching context. The other way is plain code that runs one agent after another. (→ lesson 39, 17)
- Long-lived "entity" run as a twin of a real thing (a loyalty customer sends a signal; the run wakes, acts, sleeps). (→ lesson 45, 43)
- Latency cost of durability: "tens of milliseconds" per step; fine for minutes-to-days runs, maybe not for real time. (→ lesson 45)
## Evidence and numbers
- "1,350th turn ... your application crashes, no sweat ... you will not be reburning those tokens" [00:10:41] (illustration, not measurement).
- One customer moved from "25% of our time on business logic" to "75%" after dropping self-run queues [00:16:25] (anecdote, vendor).
- Streaming and passing large payloads by reference were "top priority" gaps [00:18:02] (vendor roadmap; date-sensitive).
## Against the course
- None found. Lesson 33 and 45 describe state that survives a crash; this talk is a concrete mechanism (replay of a recorded history), and it admits weak spots: idempotency is on the developer.
## Usable material
- Diagnosis: step 1350 of a long run fails with a crash; the team's restart pays for all 1350 model calls again. First wrong: results of finished calls were not recorded.
- Prediction: kill the worker mid-run; options: starts over / resumes after last recorded step / loses the tool result.
- Non-code: a loan application that waits four days for a customer document; what holds the waiting state?
