# MCP: Origins and Requests For Startups — Theodora Chu, Model Context Protocol PM, Anthropic
- id: x-8pBqWiTzk · url: https://www.youtube.com/watch?v=x-8pBqWiTzk · date: n/a (not in meta) · minutes: 18
- speaker / org: Theodora Chu, product manager, Model Context Protocol, Anthropic
- substance: 2
- lessons: 9, 10
## Gist
The protocol began when two engineers kept copying context (chat messages, error logs) into the model's window by hand, and wanted the model to reach out and fetch it. It had to be open and standard so integrations are not tied to one client. The rest is project history, a roadmap, and a list of what startups could build.
## Ideas the course can use
- The origin story fits the "copy and paste" pain that lesson 10 can open with: the model's window is only as good as what is in it, and a person is the pipe. (→ lesson 10, → lesson 11)
- A server has three users: the end user, the client developer, and the model. "A lot of people forget that the model is a user." Design from the prompts users will type to the tools the model needs. (→ lesson 9)
- One-to-one wrapping of API endpoints as tools is "not the right way". (→ lesson 9)
- Servers are mostly built for developer tools; vertical servers (sales, finance, legal, education) are the open ground. (→ NEW: non-code connectors, see lesson 56)
- Elicitation example: "book me the best flight"; the server asks what "best" means (cheapest or fastest). (→ lesson 36)
- A bet that models will write their own connectors on the fly. (→ lesson 10; speculative)
## Evidence and numbers
- Launch confusion: "What's MCP?" and "can't models call tools already?" persisted "from November all the way to early this year" [00:05:04] (history; no lesson use)
- "80% / 10% / 10%" weighting of what to build: more and better servers first [00:13:36] (opinion, not a fact)
## Against the course
- none found. The design stance (the model is a user) matches lesson 9.
## Usable material
- Recall prompt: name the three users of a connector.
- Non-code example: a finance or legal connector that returns the answer to "what is the status of this contract", not a list of endpoints.
- Thin and early; mostly history and roadmap.
