# Your Agents Are in Solitary Confinement: Why MCP & A2A Aren't Enough — Vlad Luzin, Band
- id: UOcHfR3_tys · url: https://www.youtube.com/watch?v=UOcHfR3_tys · date: unknown · minutes: 18
- speaker / org: Vlad Luzin, co-founder and CTO, Band (agent communication layer)
- substance: 2
- lessons: 39, 53
## Gist
Same thesis as his other talk (toq-jyGLZDk): agents in separate sessions need to talk to each other, tool-call and task protocols are too low level, and it is a distributed systems problem. This version adds a manager view: a desktop app that tracks tasks, cost by agent and by person, and where in the architecture each agent is working. It is a product pitch.
## Ideas the course can use
- The human as a router between two sessions (one works, one reviews) is the problem today, "not hypothetical"; a CTO quote shows the opposing view ("keep things simple and avoid the problem"). (→ lesson 39, 30)
- Managers need to know what agents did while they were away, what it cost by agent, and how long a human was involved; "a million tokens times three, that's a lot" to read. (→ lesson 53, 47)
- Attribution of cost to person and team, and whether a PR is the developer's work or "AI slop". (→ lesson 47, 53)
- Agents show which part of the architecture they are touching and mark it done; human is pinged only when needed. (→ lesson 36, 40)
- He claims models already know how to talk through a messaging channel, so no hand-coded loop is needed. (Untested claim; → lesson 39 as a view to weigh.)
## Evidence and numbers
- Dashboard shown: one developer session "$2,000 in tokens", an architecture session "$600" [00:14:09] (demo data; not a fact).
- Connect steps: Telegram five, Discord seven, Slack eight, WhatsApp eleven [00:04:40] (speaker count; skip).
## Against the course
- none found beyond lesson 39's likely preference for explicit handoffs over free-form agent chat; note the free-chat approach conflicts with talk rcsliSIy_YU, where two chatting agents ended in a loop of politeness.
## Usable material
- None beyond what toq-jyGLZDk covers. Duplicate talk: read one.
