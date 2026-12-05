# Agents in Production: How OpenGov Built and Scaled OG Assist - Gabe De Mesa, OpenGov
- id: 4uFVSLgD2Q4 · url: https://www.youtube.com/watch?v=4uFVSLgD2Q4 · date: n/a · minutes: 18
- speaker / org: Gabe De Mesa, software engineer, OpenGov (government ERP software)
- substance: 2
- lessons: 47, 53
## Gist
A tour of one in-product assistant: own agent loop (moved off a graph framework), a typed agent-to-agent spec as the contract between front end and back end, thumbs feedback plus evals in CI, approval pauses, sandboxes, rolling summaries. Mostly tool-specific; little general evidence on cost or ROI.
## Ideas the course can use
- Approval pause: the loop is interrupted by code, not by the model, when a tool call would change something; a human accepts or rejects. (→ lesson 48)
- Agent works in an ephemeral sandbox that is torn down after; no risk to production. (→ NEW: sandbox as a factory part, or lesson on containment)
- Rolling summary of a long thread plus recall over the summary, instead of stuffing the newest messages. (→ context lessons)
- A written spec of the agent (name, description, what it accepts) is the contract both sides build to. (→ lesson 53)
- "Shipping is the start": thumbs up/down in production plus evals in CI on real completions. (→ lesson 51)
- Left a framework when the team and use cases grew; wanted full control of the loop. (→ NEW: when to own the loop)
## Evidence and numbers
- No measured results given. Claims are qualitative ("paid off in dividends").
## Against the course
- none found
## Usable material
- Weak. A failure story is only hinted: context overloaded as conversations grow, legacy token limits.
- Prediction idea: "Agent wants to delete a record. Which part stops it?" (the code-level approval gate).
