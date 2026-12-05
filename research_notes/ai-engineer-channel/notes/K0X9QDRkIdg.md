# Claude Managed Agents and Evolution of Agentic Surfaces — Gagan Bhat & Isabella Kai He, Anthropic
- id: K0X9QDRkIdg · url: https://www.youtube.com/watch?v=K0X9QDRkIdg · date: not in metadata · minutes: 31
- speaker / org: Gagan Bhat, Isabella Kai He, Anthropic applied AI
- substance: 4
- lessons: 33, 42 (also 12, 18, 22, 45, 52)
## Gist
The speakers trace how the layer you build agents on moved from one model call, to a packaged loop, to a hosted service, as tasks grew longer. The core design idea is to split the "brain" (the loop) from the "hands" (the sandbox) and keep a durable, append-only log of every event, so a crash of either part loses nothing. It is partly a product pitch, but the architecture ideas are general.
## Ideas the course can use
- Brain and hands apart: the loop is a stateless process, the sandbox is replaceable. If the sandbox dies, start a new one and carry on; if the loop dies, re-read the log and resume. (→ lesson 45)
- Session = durable log of every message, tool call and result. It gives observability, resume, and a place to re-read context that was dropped. (→ lesson 33, 45)
- Context kept outside the window: because the log persists, the harness can re-read slices that were compacted away. Compaction stops being destructive. (→ lesson 16, 33)
- Harness parts encode assumptions about what the model cannot do, and the assumptions go stale. A fix for early-wrap-up behaviour (context resets) became dead weight, added latency and broke caching when a later model no longer showed that behaviour. (→ lesson 24)
- Session states: idle, running, rescheduling (retry after error), terminated. (→ lesson 45)
- Credentials live in a vault and are decrypted only at tool-run time; the model never sees the token. Network limited to listed hosts. (→ lesson 52, 22)
- An "outcome": a rubric of success and failure cases, graded by a separate grader agent that sends the worker back until it passes. (→ lesson 30, 34)
- A periodic offline pass over session logs and memory ("dreaming") improves memory between runs. (→ lesson 58)
- Organisation-level memory of runbooks. (→ lesson 46)
## Evidence and numbers
- Coupled design delayed first token until the container was ready; after decoupling, "60% faster time to first token" at the median and "over 90%" at the 95th percentile [00:23:17] (fact candidate: one vendor's reported latency gain; vendor claim).
- "Context anxiety": one earlier model wrapped up early near the window limit; the next model did not show it [00:07:18-00:08:49] (fact candidate, vendor report).
- "Harnesses have become the limiting factor to what models can achieve" [00:29:54] (opinion, not evidence).
## Against the course
- Lesson 24 ("every harness part is a guess") is supported. Lesson 33: the talk argues for an append-only log, not only fresh windows plus notes; check that the lesson says where the full record lives.
## Usable material
- Diagnosis: agent loop and sandbox share one box; the box dies at hour six and the whole session is lost. First wrong place: the missing separate log.
- Prediction: "The sandbox crashes mid-task. What does a split design do?" options: restart whole task / new sandbox, same log / lose the last step.
- Non-code: an SRE agent that traces a latency spike to a deploy; the same shape for an audit agent.
