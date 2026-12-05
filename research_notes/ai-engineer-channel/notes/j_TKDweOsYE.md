# Building Agents (the hard parts!) - Rita Kozlov, Cloudflare
- id: j_TKDweOsYE · url: https://www.youtube.com/watch?v=j_TKDweOsYE · date: unknown (not in meta; content suggests early 2025) · minutes: 21
- speaker / org: Rita Kozlov, VP Product, Cloudflare developer platform
- substance: 2
- lessons: 5, 45
## Gist
A product talk on one vendor's agent SDK. It frames an agent as four parts, client, reasoning model, workflow and tools, and works backwards from tools (MCP servers with state) to workflows that pause for a human. The general ideas are small and mostly well known by now.
## Ideas the course can use
- Four parts of an agent: client, reasoning, workflow, tools. A workflow tracks what has run and what comes next. (→ lesson 5)
- Human in the loop means long waits (minutes to months), so the flow must save state and resume. (→ lesson 45)
- Approval gate example: an agent may request a card, but the issue-card action is deferred until a person approves by email, chat or in-app; then it resumes. (→ lesson 45)
- Idempotence: store "requested/approved" state so a repeated approval message cannot issue a second card. (→ lesson 45; → NEW: duplicate actions)
- A tool server with memory keeps its state across different clients. (→ lesson 5)
- Sample non-code agent flow: collect this week's contacts, draft emails, send to me for approval, ping me on reply. (→ lesson 45)
## Evidence and numbers
- "about 20% of internet traffic flows through Cloudflare" [00:00:41-00:00:54] (vendor claim; not for lessons).
- Adoption: "over 75% of knowledge workers use AI" and "more than 76% of developers" [00:02:40-00:02:47] (dated claims, source not named in the talk; low trust).
- Agent outcomes: "20% revenue increases", "90% faster response times to support", "50 to 75% time savings" [00:04:47-00:05:08] (unsourced; do not use as facts without a source).
- "I haven't seen anyone using sampling in production yet" for MCP [00:09:31].
## Against the course
- none found.
## Usable material
- Diagnosis: a card is issued twice because two approval webhooks arrived and nothing recorded the first.
- Non-code: campaign email with a human approval step, which is a good finance or marketing analogue.
- Explanation prompt: why must a paused tool call survive for days?
