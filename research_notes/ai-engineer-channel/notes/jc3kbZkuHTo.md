# The Human Is an Async API — Melanie Warrick, Temporal
- id: jc3kbZkuHTo · url: https://www.youtube.com/watch?v=jc3kbZkuHTo · date: not in metadata · minutes: 19
- speaker / org: Melanie Warrick, Temporal (vendor demo)
- substance: 3
- lessons: 36, 45 (also 33, 39, 19, 8)
## Gist
Treat a person as one more tool the agent calls, but a tool that answers in minutes, days or weeks. If "ask the human" is a plain blocking call, it can be lost when the service goes down. Instead store a wait condition and accept a signal in a durable layer: the agent run is parked, the rest of the system keeps working, and the answer is injected later. A demo of an ice-cream delivery with three agents kills a worker, approves while it is down, and shows the run resume. Vendor pitch around a general idea.
## Ideas the course can use
- A person is a slow, asynchronous API: the agent asks, waits, and carries on later; the wait must not hold a thread or be lost. (→ lesson 36)
- Two pieces: a wait (pause this one run, store it) and a signal (the answer arrives from outside and goes into the run). (→ lesson 36, 45)
- A pause stops one branch only; other orders are still processed. One order, one run. (→ lesson 36, 37, 39)
- Timeouts on a human wait: wait only so long, then do something else. (→ lesson 36, 44)
- After a crash the log is replayed up to where the run stopped, not redone; the approval given while the system was down was queued and then applied. (→ lesson 45)
- Split steps by kind: the loop and its steps are deterministic flow; model calls and tool calls are the unreliable parts that touch the outside. (→ lesson 44, 45)
- When should a person be in the loop? When the cost of being wrong is high; the other side is alert fatigue, where people just answer yes, yes, yes. Balance case by case. (→ lesson 19, 36, 21)
- Harness described as the structure around the loop (tools, memory, guardrails, security), with durability part of it. (→ lesson 7, 45)
## Evidence and numbers
- "Millions of workflows out there parked" is claimed possible [00:08:49] (vendor claim, no source).
- Humans will take "several minutes, maybe days, maybe weeks" [00:14:33].
- No measured results.
## Against the course
- none found. Supports lesson 36 on why a human step needs state, not only a question.
## Usable material
- Diagnosis: a high-value order needs approval; the "ask human" call blocks the process; the service restarts overnight and the question is lost. First wrong place: the wait lived in memory.
- Prediction: while one order waits for a person, what happens to the other orders (stop / continue / queue)?
- Non-code: contract review where one clause waits for legal sign-off for a week while other clauses continue.
- Explanation prompt: why is "alert fatigue" a design problem and not a user problem?
