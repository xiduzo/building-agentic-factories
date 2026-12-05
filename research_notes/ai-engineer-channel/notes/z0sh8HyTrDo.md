# Your Finance Agent's Bottleneck Is You — Ramana Siddanth Emani, Auditoria AI
- id: z0sh8HyTrDo · url: https://www.youtube.com/watch?v=z0sh8HyTrDo · date: unknown · minutes: 13
- speaker / org: Ramana Siddanth Emani, data scientist, Auditoria AI (production agents for finance)
- substance: 2
- lessons: 56, 36
## Gist
Demos fail in production because the agent meets data it has not seen. Models, chips and frameworks get swapped on a schedule, so the lever is the speed of your own fix loop. His proposal: many sub-agents in separate work areas, skills, tool connections, one small interface, then goals and loops so the human is a verifier, not the limit. Despite the title, nothing here is about finance work beyond one remark on accountability. It is about engineers fixing bugs in a finance product.
## Ideas the course can use
- The bottleneck in a working factory is the human's attention, not the model: the speaker says keep the human as "verifier, but not the throughput ceiling". (→ 53, → 31)
- Walk through a bug flow in nine steps (ticket, requirements, root cause from traces and logs, test first, fix, local checks, PR, review and merge, deploy to dev and stage, back to QA) and ask where a human is needed: he says first and last. A good exercise for placing human checkpoints. (→ 55, → 21)
- Production failures as input: each day ask the agent to list the bottlenecks of its own process and remove one; after a month a one-sentence request starts the whole flow. (→ 36, → 57)
- A goal plus a loop: "data in the report does not match source; fix it" and let it run. (→ 5)
- "Dreaming": a background job that compacts what many customers do in sessions into a few data points the system can use. (→ 36, → 45)
- Finance accountability: a controller signs off compliance; reviewing "agent to agent" leaves open who is accountable ("you can't say the model did it"). (→ 56, → 22)
- One small interface for many tasks reduces the effort of switching between tools. (→ 31)
## Evidence and numbers
- "With 48 GB of RAM ... you can have 50 active work trees" [00:04:30] (speaker claim, hardware-specific, skip)
- A new model comes about every "3 and a half months", new chips "perhaps 1 year" [00:02:30] (loose, will age)
- Claim of "10x" productivity, no evidence shown [00:00:50]
## Against the course
- Lesson 56 (finance): the talk gives no finance-specific method, so it does not back or contradict it. The one finance point (accountability when review is agent to agent) supports keeping a named human owner. His advice to remove the human from the loop with "recursive self-improvement" is unsupported and runs against the course's emphasis on diagnosis and defence.
## Usable material
- Prediction: where in a nine-step bug flow must a human step in? Compare with learner answers.
- Non-code: a month-end report mismatch: goal "find why this total differs from the source ledger"; agent gathers logs and ties out; a controller signs off.
- Explanation prompt: if models, chips and frameworks are swappable, what is the part that is yours to improve?
