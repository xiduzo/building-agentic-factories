# Productionizing LLM Gateways: Architecture, Tradeoffs and Hard Lessons - Kanish Manuja, Twilio
- id: zrZ1amZBSPw · url: https://www.youtube.com/watch?v=zrZ1amZBSPw · date: unknown (not in meta) · minutes: about 14
- speaker / org: Kanish Manuja, principal engineer, Twilio
- substance: 3
- lessons: 48, 56, 57 (resilience), new (gateway trade-off)
## Gist
A gateway sits between apps and model providers. Its core fight is availability, latency, guardrails and cost: in a degraded moment you cannot maximise all four, so pick and give callers the levers. Normal software tools (retry, circuit breaker) fit models badly because calls are slow and costly. Technical, but several ideas travel to any factory.
## Ideas the course can use
- Four-way trade-off: availability, latency, safety checks, cost. Good for a lever or prediction figure. (→ lesson 48, 57)
- Per-request fallback to a second provider instead of blind retries; retries multiply cost and tail latency. Parallel calls double the cost. (→ lesson 57)
- Pull a failing supplier out of use for a cool-down, then try it again. (→ lesson 57)
- Second provider needs more spare capacity, not less: it is the last line of defence. (→ lesson 57 diagnosis)
- A stream commits you: once tokens are sent you cannot switch provider; the "something went wrong" message is by design. (→ NEW: commitment point)
- Fallbacks are not transparent: differences in tool formats, limits and stop reasons; test them. (→ lesson 57)
- Measure slowness per route, not one average; a timeout per model class; "a reasoning model's normal is a chat model's outage". Missing timeouts cause silent outages. (→ lesson 56)
- Fail open or fail closed when a safety check is down: pick the worst case you can live with. Give checks a time budget; place them before, beside or after the model. (→ lesson 48)
- Separate keys per use case so a noisy tenant cannot starve others; shed load, bound queues. (→ lesson 57)
- Central control does not need central traffic: centralise governance, not the single deployment. (→ lesson 53)
## Evidence and numbers
- Same reasoning prompt "can take somewhere from 2 seconds to 60 seconds" in production [00:08:42] (anecdote on latency variance; not a general fact).
- Hedge: fire a second request once the first used about 90 percent of its latency budget [timestamp not found, near 00:09:00] (technique, not a number to teach).
## Against the course
- none found.
## Usable material
- Diagnosis: backup provider also fails during an outage because it was never given the same capacity or testing.
- Prediction: safety check service is down; fail open or closed for a toxicity filter versus a payment step?
- Lever: lower the timeout and see availability drop while tail latency improves.
