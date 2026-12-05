# From coding to Knowledge work agents — Karan Vaidya, Composio
- id: xxfMT-bPEmU · url: https://www.youtube.com/watch?v=xxfMT-bPEmU · date: unknown (2026) · minutes: 21
- speaker / org: Karan Vaidya, co-founder and CTO, Composio
- substance: 5
- lessons: 10 (also 16, 20, 31, 46, 52, 53)
## Gist
Coding agents work well because code comes with six things around it that other work lacks: one place for all the facts, a history, context (map and style), checks that run themselves, walls around what the agent can do, and undo. Knowledge work (sales, support, hiring, finance) has none of them, so agents there "work blind". The bottleneck has moved from the model to this surrounding system.
## Ideas the course can use
- Six primitives code gives for free: centralization, history/record, context (map = architecture, style = what good looks like here), verification, governance, reversibility. A checklist for "is this work agent-ready" for non-code work. (→ lesson 46, NEW: agent-ready check for non-code work)
- A record of agent actions does three jobs: memory for the agent, trust for people (check the app, not the agent's report), and raw material for skills (patterns across logs show how the company works). (→ lesson 53, 14, 16)
- Three levels of know-how: how a tool works in general, how this company does it, how this person likes it. (→ lesson 13, 14)
- Checks that pass can still miss the point: "every check from the past slide would have passed. The emails were valid." Code checks tell right from wrong; they do not ask "should this go out at all?" (→ lesson 31, NEW: valid output, wrong action)
- Two missing checks: compare a draft against past approved work; run destructive steps in a sandbox that mocks the real tools, review, then release. (→ lesson 52)
- Governance as layers with size matched to blast radius: own branch, no merge to main, code owners, preview not production. (→ lesson 52)
- Two wall types: deterministic reach (read-only hiring agent, support agent drafts but cannot send) and policy on behaviour ("never delete more than 10 emails without my permission"). Walls live outside the agent. (→ lesson 52)
- Undo changes the trust model: with code, trust after the fact; with no undo, trust must come before the act. Split actions into reversible (label) and irreversible (hard delete, wire, sent mail). (→ lesson 52, 20)
## Evidence and numbers
- "300 million tool calls happening every month... billion plus tool calls in total" [00:19:30] (vendor claim; not a lesson fact)
- Meta alignment lead's agent deleted "200 emails", ignored her stop, she ran to the machine; confirm-first instruction "was just a prompt which probably would have compacted away" [00:13:00] (second-hand story, public)
## Against the course
- Lesson 12 says instruction files are advice; this talk backs it. Lesson 31 (read the runs): this says a record is the base for trust. No contradiction; it adds that valid output can still be the wrong action.
## Usable material
- DIAGNOSIS (first-hand): speaker's hiring-outreach agent sent mass mail to real candidates; every check passed (valid addresses, real people); fault: no step asked whether it should send at all and nothing previewed it. Clues: no draft review, no sandbox, live send. Good for a figure with parts: request, draft, check, send.
- DIAGNOSIS (second-hand): "confirm before deleting" lived only in the prompt; compaction removed it; 200 mails deleted. Fault at the context/compaction step, not the model.
- Prediction: "Which action needs a sandbox first: add a label, or hard-delete mail?"
- Non-code: sales deal spread over five apps; the agent must first stitch it together.
