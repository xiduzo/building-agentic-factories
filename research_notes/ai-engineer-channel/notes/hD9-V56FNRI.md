# AI Agents Are Just Distributed Systems Now
- id: hD9-V56FNRI · url: https://www.youtube.com/watch?v=hD9-V56FNRI · date: unknown (meta empty) · minutes: 20
- speaker / org: Salman Munaf, TikTok
- substance: 4 (a compact failure checklist that maps well to diagnoses)
- lessons: 45, 40, 20, 48
## Gist
Once an agent calls tools and changes state, the risk is no longer a wrong answer but a side effect in the world. The agent is a "probabilistic coordinator" in a system that used to have deterministic ones, so it needs deterministic controls around it. Better models help but cannot remove network failures, stale data or hostile input.
## Ideas the course can use
- A timeout means "unknown", not "failed". A refund call times out; the agent may retry and pay twice. Fix: request ids, idempotency keys, a status lookup. (→ lesson 45, step 7)
- Retries by default: agents retry first, so cap max turns, spend and parallel calls, add backoff and circuit breakers. (→ lesson 34; → NEW: retry storms)
- Context that can change an action is state, not text. Treat memory as a cache with a source of truth and provenance, and invalidate it when the source changes. (→ NEW: stale context is state)
- Multi-step work that crosses systems needs a defined compensating action per step (a wrong email needs a correcting email). (→ lesson 45)
- Approval tied to action, time, actor and expiry, not a blanket yes: a $30 refund approval must not stretch to $300. (→ lesson 48 or lesson 20)
- Traces, not logs: model, prompt, tool calls, responses, errors, retrieved context, writes and approvals. (→ lesson 45)
## Evidence and numbers
- "the timeout does not actually mean that there a failure had occurred. It means unknown." [00:08:25] (supports: idempotency lesson)
- "if a user has given an approval to approve a $30 refund, it shouldn't turn into a subsequent approval for $300" [00:16:05]
- Names two incidents: a production database deleted, and a chatbot that gave a wrong refund [00:01:07] (fact candidates only if sourced; the speaker gives no detail)
## Against the course
- None found.
## Usable material
- Diagnosis: refund tool times out, agent retries, customer paid twice; find the step where "unknown" was read as "failed".
- Diagnosis: agent updates the ticket, emails the customer, fails to update the CRM; what undoes the email?
- Non-code: finance refund, customer email, CRM entry.
- Recall: "Why is a timeout not the same as a failure?"
