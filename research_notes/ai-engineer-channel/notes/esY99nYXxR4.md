# How we solved Context Management in Agents
- id: esY99nYXxR4 · url: https://www.youtube.com/watch?v=esY99nYXxR4 · date: unknown · minutes: 17
- speaker / org: Sally-Ann DeLucia, head of product, Arize
- substance: 4
- lessons: 16
## Gist
DeLucia tells how her team's own agent got stuck in a loop: the data it was asked to analyse grew, hit the context limit, failed, grew again. They tried three fixes. Cutting to the first 100 characters made follow-ups look like new conversations. Asking a model to summarise was too inconsistent, with no control over what was kept. What stuck: keep the head and the tail, move the middle into a store the agent can read back by id, and push heavy work into sub-agents. She adds a test for long sessions: load 10 turns, test the 11th.
## Ideas the course can use
- Vicious loop: the system that analyses data is limited by that data's size. It fails, more data is added, it fails again. (→ lesson 16, → diagnosis)
- Fix 1, cut to the start: the agent forgets, and a follow-up reads like a new chat. "Over-truncation broke the reasoning." (→ lesson 16 step on what each way loses)
- Fix 2, summarise: "the obvious choice" and the most surprising failure; no control over what survives and it is inconsistent. (→ lesson 16)
- Fix 3 that worked: keep head and tail, store the middle outside the window with ids and a short preview; keep the latest result of repeated tool calls; never touch the system prompt. The agent decides when to fetch back. (→ lesson 16, lesson 15)
- Heavy work goes to a sub-agent; the main chat stays light and gets only the result. (→ lesson 16, lesson 44)
- Long-session test: replay 10 turns, then check the 11th. Late-session failures become testable and need not wait for a user report. (→ lesson 51, lesson 16)
- Context management is a product and experience problem, not only engineering: users stay in one long chat as they move around. (→ lesson 16, lesson 56)
- Open issues she names: no principled context budget, no metric for context quality, no real long-term memory across chats; selection is still a rule of thumb. (→ lesson 16)
- "Agents don't fail because of prompts, they fail because of context." (→ lesson 2)
## Evidence and numbers
- Sessions grew from "less than 10 turns" to "20 plus" [00:12:00] (one product; anecdote)
- Test design: "load 10 turns and then we test the 11th" [00:08:30]
- She notes that a public leak of another coding agent showed a similar head-and-tail cut [00:13:30] (second hand; do not use)
## Against the course
- Lesson 16 offers compaction (summary), notes and reset. This talk reports that summary failed for her and a store-with-ids won. Check that lesson 16's compaction step does not suggest summary is always safe; the course says compaction loses detail, so mostly aligned.
## Usable material
- Diagnosis: follow-up question "tell me more about input B" gets an answer from nowhere; first error: the old turns were cut with no store to read back.
- Prediction: keep only the first and last 100 characters plus a store of the middle; what can the agent still do? (read the middle back by id).
- Lever: turns in a session against failure rate, with and without the store.
