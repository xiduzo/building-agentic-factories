# 300 Agents, 60 People: How We Secured Our Own AI Agents - Aiden Sochowski, Runlayer
- id: BgLdvF7Qkh8 · url: https://www.youtube.com/watch?v=BgLdvF7Qkh8 · date: unknown (not in local data) · minutes: 17
- speaker / org: Aiden Sochowski, founding engineer, Runlayer (agent security vendor)
- substance: 3
- lessons: 52, 20, 47
## Gist
A company of 50 to 60 people found over 300 agents running each day once it logged every session and tool call through a gateway. Static rules were hard to write; the useful controls were checking each tool call against the agent's stated task, narrowing tools from observed use, and tight write scopes so one agent cannot poison another. The same logs exposed cost problems.
## Ideas the course can use
- Inventory first: more agents than people; map them by topic and risk; each tool call is an attack surface (hostile input in, destructive action or data out). (→ lesson 52, 53)
- Per-call rules are brittle because safety depends on context; some attacks span a whole session (e.g. a reviewer agent that a code author argues into approving). (→ lesson 18, 30)
- Drift check: a classifier reads the session and asks if each tool call still fits what the agent was defined to do. (→ lesson 18)
- Narrow-by-observation: from the history of one well-scoped agent's tool calls, suggest which tools to remove; a call outside the usual range flags a risky run early. (→ lesson 52, 21)
- One agent's output is another's input: a resume with hostile text read by a second agent. Scope writes tightly so context stays "pure and not poisoned". (→ lesson 20, 17)
- Logs also show waste: a vibe-coded connector erred over and over and the cost ballooned; fix is monitoring, rate limits, budgets. (→ lesson 47)
- Model switch raised cost "over like 100X within a week"; nobody had evals to justify the bigger model. (→ lesson 47, 51)
## Evidence and numbers
- "company around 50-60 people we have over 300 agents that are running every single day" [00:01:32] (one company; fact candidate with care)
- Cost "over like 100X within a week" after switching to a stronger model [00:13:35] (anecdote, no source; do not use as fact)
## Against the course
- None found. It adds that inbound and outbound policy is hard to write in advance, which nuances lesson 18 (guardrails): rules need monitoring and tuning.
## Usable material
- Diagnosis: recruiter bot with access to applicant tracking, calendar and messaging reads a resume with hidden instructions; first fault is the resume entering context unmarked, second is the bot's over-wide tools.
- Diagnosis: PR reviewer agent approves after the author argues in comments.
- Non-code example: recruiting and support email agents (lesson 20 trifecta).
- Prediction: after a week the cost of a connector run is 5 times higher; first look: errors in the connector.
