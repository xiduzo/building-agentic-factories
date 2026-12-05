# Your MCP Server is Bad (and you should feel bad) - Jeremiah Lowin, Prefect
- id: 96G7FLab8xc · url: https://www.youtube.com/watch?v=96G7FLab8xc · date: n/a (not in meta) · minutes: 55
- speaker / org: Jeremiah Lowin, founder and CEO, Prefect (maker of fastmcp)
- substance: 5
- lessons: 9, 10, 15, 19, 36
## Gist
A tool server is a user interface for an agent, not a wrapped API. Humans and agents differ on three things: discovery is cheap for people and costly for agents (every session reads every description), iteration is cheap for people and slow for agents (each call resends the history), and the agent's memory is small. From that comes a short rule set: outcomes not operations, flatten arguments, instructions are context, respect the token budget, curate ruthlessly.
## Ideas the course can use
- Discovery, iteration, context: the three differences between a human developer and an agent. "An agent can find a needle in a haystack, but it looks at every piece of hay." (→ lesson 9, → lesson 15)
- Outcomes over operations: one tool "track latest order" (three calls hidden inside) beats three atomic tools. Do not use the agent as glue when you know the algorithm; an agent as orchestrator is "expensive, slow, hard to debug, stochastic". "One tool = one agent story." (→ lesson 9, → lesson 8)
- Name tools and arguments for the agent, not for future developers. Flat top-level arguments, enums or literals for a closed set; avoid coupled arguments (one value decides which values of another are valid). (→ lesson 9)
- Examples are contracts: one example with two tags gave two tags every time, even when asked for ten. (→ lesson 12, → lesson 9)
- Errors are prompts: the agent reads the error as its next instruction. Put recovery guidance in errors (progressive disclosure), but a scary error can make the agent avoid the tool for good. (→ lesson 9)
- Double documentation (tool changed on the server, old text left in a system prompt) is worse than poor documentation. (→ lesson 12)
- Read-only hint on a tool lets the client decide on permissions; elicitation asks the user mid-call, mostly for approvals, but client support is thin. (→ lesson 19, → lesson 36)
- Do not ship a converted REST API; it is fine to bootstrap with one, then curate. A Fiverr engineer cut a server from 188 tools to five. (→ lesson 9, → lesson 10)
- If you control the client you can put workflow know-how in skills or files instead of the server. (→ lesson 13)
## Evidence and numbers
- "50 tools is where I draw the line", per agent not per server [00:35:53 to 00:36:38] (fact candidate: tool count smell, the speaker's rule of thumb, not a measurement)
- "800 endpoints" against a 200,000-token window leaves a few hundred tokens per tool [00:28:30] (illustration, arithmetic)
- GitHub server "like 200,000 tokens" at handshake, and "170 tools" [00:27:41, 00:35:53] (spoken from memory, "the meme right now"; verify before use)
- Fiverr server "188 down to five" [00:37:27] (case)
- fastmcp "downloaded a million and a half times yesterday" [00:02:01] (not needed)
## Against the course
- Lesson 10 presents connectors as the answer to rewriting tools per harness. This talk adds the cost: many connectors are bad wrapped APIs, so the standard does not give quality. Lesson 10 should say so.
## Usable material
- DIAGNOSIS: a refund agent has 800 tools from a wrapped API; the work first goes wrong at the handshake (no room left), not in the model.
- Prediction: "Your example shows two tags. How many does the agent write?"
- Lever: tool count vs context left and wrong-tool rate.
- Non-code: a finance agent offered "get customer, filter invoices, check status" versus "status of latest invoice for this customer".
- Explanation prompt: why does an example act as a contract?
