# MCP Doesn't Suck. Your Agent Does. — Jan Čurn, Apify
- id: pAnLpiAG6Es · url: https://www.youtube.com/watch?v=pAnLpiAG6Es · date: n/a (not in meta) · minutes: 19
- speaker / org: Jan Čurn, founder and CEO, Apify
- substance: 3
- lessons: 9, 10, 15
## Gist
The loud complaint is that MCP eats context and CLIs are better. Čurn says the first is a harness fault, not a protocol fault, and walks through three fixes (sub-agents, progressive tool discovery, code mode). CLIs win locally because agents know the shell, but they are a black box with no standard remote access, so MCP is better for remote systems. He pitches a tool that puts MCP behind one bash call.
## Ideas the course can use
- Early harnesses loaded every tool of every server at the start, so a third of the window was gone before any work. The spec says nothing about this; it is the harness's job. (→ lesson 10, → lesson 15)
- Sub-agents move context cost but do not remove it, and secrets in a tool result stay in the context. "Context is a bad place for sensitive values or large data." (→ lesson 17, → lesson 20)
- Progressive tool discovery: a search tool finds other tools and adds them to the context only when needed. (→ lesson 15)
- Code mode: models call code better than they call tools, because tool calling is an artificial construct that had to be synthesised into training data. (→ lesson 9)
- Why CLIs work: they load progressively, agents have seen the shell for decades, and running one is already code. But there is no standard transport, so no clean way to inject credentials or observe. (→ lesson 10, → lesson 22)
- Use standard connectors for remote access, a shell wrapper for local use; the two are not rivals. (→ lesson 10)
## Evidence and numbers
- "10 to 15,000 servers" [00:00:58] (spoken estimate; do not use)
- Connector evals with one harness and model: CLI and the wrapper cost about the same; raw MCP "consumed more tokens" [00:17:26] (early, vendor test, charts not readable in transcript; not a fact candidate)
- "Maybe one-third of your context would be gone" with 100 tools [00:02:32] (illustration, hedged)
## Against the course
- Lesson 10 treats connectors as the answer to rewriting tools; this talk says the public backlash is mostly about harness design. Lesson 10 could add: a connector standard says nothing about how the harness loads it.
## Usable material
- Prediction: "Ten servers, ten tools each, loaded at start. What share of the window is gone before the first question?"
- Lever: tools loaded at start vs context left.
- Tension with talk 96G7FLab8xc: Čurn blames the harness, Lowin blames bad servers. Both are partly right and a lesson can show where each fault sits.
- Largely a pitch; keep short.
