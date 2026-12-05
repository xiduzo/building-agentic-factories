# Deterministic Infra for Non-Deterministic AI Agents - Nishant Gupta, Meta Superintelligence Labs
- id: APh1Vx0oLmQ · url: https://www.youtube.com/watch?v=APh1Vx0oLmQ · date: unknown · minutes: 7
- speaker / org: Nishant Gupta, tech lead, Meta (training and inference infrastructure)
- substance: 4
- lessons: 45
## Gist
A short argument that agents are distributed systems: stateful, long-running, and different on each run, on infrastructure built for short, predictable requests. The model's mistake is not the main risk; the infrastructure can turn a small mistake into an outage. Rule: the model proposes, the platform decides.
## Ideas the course can use
- "The model suggests, the platform decides": the model makes proposals, infrastructure validates, a policy engine approves, an execution gateway enforces. Never let the model control production directly. (→ 45, → 41)
- Failures are mostly not hallucinations: recursive reasoning loops, workflow deadlocks, retry amplification, context corruption, memory poisoning, cost explosions [00:01:33]. (→ 45, → 47)
- Retry spiral: a tool error, the agent sends a slightly different but still invalid request, repeats, each retry uses more compute and deeper reasoning; "a minor API error became a compute incident". (→ 45, → 47)
- Many multi-agent failures are "consistency failures masquerading as reasoning failures": shared memory brings stale reads, conflicting updates, drift. (→ 45, → 12)
- Traces must show why, not just what: planning decisions, tool calls, memory lookups, state changes. (→ 45)
- Safety in layers: prompt controls, tool permissions, policy checks, human approval, audit; each catches a different class. (→ 41, → 45)
- Humans remain as exception handlers, calibrators and reviewers of ambiguous cases: "allocating human attention where it provides the maximum value" [00:04:38]. (→ 53)
- Old reliability patterns map over: circuit breaker to tool isolation, rate limit to agent limit, retry to controlled recovery, quota to cost governance, observability to agent tracing. (→ 45, → 47)
## Evidence and numbers
- None; no data given.
## Against the course
- He calls human supervision permanent, not "a temporary necessity" [00:04:38]. Where a lesson implies the person leaves the loop over time, this is a counter-position (the Sonar panel in this batch predicts the opposite).
## Usable material
- Diagnosis seed (generic, not a named incident): the retry spiral above, with the first wrong step being "no cap on retries or loops".
- Explanation prompt: "Why does the platform, not the model, decide?" Recall: name two failures that are not hallucinations.
- Short talk, no first-hand story.
