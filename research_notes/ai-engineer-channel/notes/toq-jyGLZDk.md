# Why Your AI Agents Can't Talk to Each Other (Yet) — Vlad Luzin, BAND
- id: toq-jyGLZDk · url: https://www.youtube.com/watch?v=toq-jyGLZDk · date: unknown · minutes: 17
- speaker / org: Vlad Luzin, co-founder and CTO, BAND (launches a connection layer for agents)
- substance: 2
- lessons: 39, 10, 40
## Gist
People already run several agent sessions on one task (one plans, one reviews) and act as the router between them. "Loop engineering" replaces the human router with a script. He argues chat apps and protocols (tool calls, agent-to-agent) are the wrong level, and that connecting remote agents is a distributed systems problem needing ordered messages, retries, persistence, identity and observability. Then a product pitch.
## Ideas the course can use
- Adversarial pair: two stateful agents on one task (plan and review, write and review); the human is "a network router moving packets" between them. Loop engineering automates the router. (→ lesson 30, 34)
- Why several agents at all: single-agent limits he lists are confirmation bias, attention dilution, context fragmentation and recall degradation; a bigger window does not fix them. (→ lesson 2, 17, 30)
- Weak points of tool-call and task protocols as a way for agents to talk: tool calls are stateless (you cannot ask the agent again what happened), task messages flow one way unless both sides run client and server, long REST chains time out. (→ lesson 10, 40)
- What a handoff transport needs: real-time, ordered (models expect ordered messages), retries, persistence and rehydration after a crash, and a way to bind thread, session and run ids of different agent tools to one task. (→ lesson 40, 45)
- Governance: identity and observability that includes the tool calls made after a message arrived. (→ lesson 53)
- Human sees every agent-to-agent conversation and can be invited in. (→ lesson 36)
## Evidence and numbers
- Setup steps to connect an agent to chat apps: "Telegram five, Discord seven, Slack eight, WhatsApp eleven" [00:03:03-00:04:38] (speaker count; skip as fact).
## Against the course
- Lesson 10 presents connectors as tools from existing systems; he argues tool-call protocols are too low level for agent-to-agent work. Nuance only; it is his product's thesis.
## Usable material
- Failure idea: "agent A asks agent B again what it did, but the tool call kept no state."
- Mostly a pitch. Overlaps with talk UOcHfR3_tys by the same speaker; use only one of them.
