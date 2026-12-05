# Building Agents with Model Context Protocol - Full Workshop with Mahesh Murag of Anthropic
- id: kQmXtrmQ5Zg · url: https://www.youtube.com/watch?v=kQmXtrmQ5Zg · date: n/a (not in meta; content places it in early 2025) · minutes: 104
- speaker / org: Mahesh Murag, applied AI team, Anthropic
- substance: 3
- lessons: 9, 10, 15, 17, 52
## Gist
Mostly a talk with long question time, not a hands-on workshop. Models are only as good as the context they get; a standard protocol turns a many-by-many integration problem into one connector per system and one client per harness. The three parts of the protocol are split by who controls them: tools (the model), resources (the application), prompts (the user). Then agents as an augmented model in a loop, composability, sampling, a registry and discovery. Dated: it predates later work on tool loading and code mode.
## Ideas the course can use
- N times M: before a standard, each client-and-system pair is its own work; with one, each side builds once. (→ lesson 10)
- Who controls what: tools are model-controlled, resources application-controlled (the app decides what enters the window), prompts user-controlled (predefined templates, like a slash command). (→ lesson 10, → lesson 11)
- An agent is an augmented model (retrieval, tools, memory) in a loop; the builder focuses on the loop, context management and memory, not on every integration. (→ lesson 6, → lesson 10)
- Enterprise split: the team that owns the vector store publishes one connector and other teams use it, like microservices. (→ lesson 46)
- Compose: a client and a server are a logical role, so an agent can be a server to one party and a client to others; a chain of specialised agents. Compounding errors: each layer must check what it passes on. (→ lesson 39)
- Sampling: a server asks the client's model for inference, and the client keeps control of cost, privacy and refusal. (→ lesson 18; low priority)
- Registry and well-known address: agents find and install tools they were not built with; Anthropic says it trusts the model to pick among hundreds but does not yet trust unverified servers; verification and an allow-list in between. (→ lesson 15, → lesson 52)
- Tool annotations such as read-only versus write let a client know if a call acts. (→ lesson 19, → lesson 21)
- Where logic belongs: retry and business logic nearer the server, since clients meet servers they have never seen. (→ lesson 9)
## Evidence and numbers
- "Good up to like 50 or 100 tools; Claude good up to a couple hundred in my experience" [Q&A, no timestamp, near 00:45:00] (opinion, early 2025; conflicts with later advice; do not use as a fact)
- "Something like 1,100 community built servers" [early talk] (dated)
- "Wrote 15 servers in 45 minutes each with Claude" [Q&A] (anecdote)
- Server holds the OAuth token and gives the client a session token [01:14:36] (design claim; contested in the room)
## Against the course
- Lesson 9 and 15: the 50 to 100 tools limit stated here is higher than later talks (50 per agent as a smell, in talk 96G7FLab8xc). A sign that limits move with models and clients; teach the mechanism, not the number.
- Lesson 52: the server holds the user's token here. Talk EtZwTYahfek keeps real credentials out of the agent's reach by a proxy. Two designs for the same problem.
## Usable material
- Prediction: "Three teams each build access to the same database. A fourth team arrives. How much new work?" (N times M).
- Non-code: a research agent with search, fetch and file tools plus a fact-checker agent and a writer agent (a report line in three roles).
- No clear failure story. Long; most value is in the vocabulary of who controls each part.
