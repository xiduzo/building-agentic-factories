# The Future of MCP — David Soria Parra, Anthropic
- id: v3Fr2JR47KA · url: https://www.youtube.com/watch?v=v3Fr2JR47KA · date: n/a (not in meta) · minutes: 19
- speaker / org: David Soria Parra, Model Context Protocol co-creator, Anthropic
- substance: 3
- lessons: 10, 15, 13, 19
## Gist
2025 was coding agents, which are the easiest case (local, verifiable, a developer watching). 2026 is general agents for knowledge workers, which need connectivity to many systems. No single method wins: skills carry know-how, CLIs and computer use suit local sandboxes, MCP suits rich meaning, remote use, authorisation and governance. The harness must do progressive discovery and programmatic tool calling; server authors must design for agents. Rest is roadmap.
## Ideas the course can use
- Why coding agents are the easy case: local, checkable by a compiler, a human nearby, a UI. Knowledge-work agents lose all of that and need connectivity. (→ lesson 10, → lesson 56)
- "Connectivity is not one thing": skills (know-how), CLI or computer use (local, in training data, needs a sandbox), standard connectors (rich semantics, no sandbox, authorisation, policy). "Use all of it." (→ lesson 10, → lesson 13)
- The protocol only moves information; the client decides what to put in the window. Loading all tools up front is a client choice. Defer loading with a tool-search tool. (→ lesson 15)
- Programmatic tool calling: composing calls in a script avoids letting the model orchestrate with inference at every step (slow, costly). A typed output description lets the model compose. (→ lesson 9, → lesson 8)
- Do not map a REST API one to one; design for the agent, starting from how you would want to use it yourself. (→ lesson 9)
- Skills shipped through the connector, so the server author can update know-how without a plugin registry. (→ lesson 13)
- Asynchronous tasks as agent-to-agent communication; once-per-company login (cross-app access); discovery of servers on well-known addresses. (→ lesson 36, → lesson 52; low priority)
## Evidence and numbers
- "110 million monthly downloads", "roughly double the time" for React to reach it [00:02:39] (vendor claim, ages fast)
- "Current streamable HTTP is very hard to scale" [00:13:58]; stateless transport coming "in June" [00:13:58] (roadmap, will age)
- Tool search before and after in a coding agent: "massive reduction in tool context usage" [00:09:00] (no number given)
## Against the course
- Lesson 10 may suggest a connector is the answer to all tool access. Soria Parra says CLIs are best where a sandbox exists; add this nuance.
## Usable material
- Prediction: "A finance analyst agent must reach five web apps and a shared drive. Which route fits: shell commands, computer use, or standard connectors?" with reasons (no sandbox, authorisation).
- Non-code: marketing and finance are named as the next agent users.
- Mostly roadmap and ecosystem talk; keep the lesson use small.
