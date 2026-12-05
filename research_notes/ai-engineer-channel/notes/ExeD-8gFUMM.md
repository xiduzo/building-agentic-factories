# Full Spec MCP: Hidden Capabilities of the MCP spec — Harald Kirschner, Microsoft/VSCode
- id: ExeD-8gFUMM · url: https://www.youtube.com/watch?v=ExeD-8gFUMM · date: unknown (2025, meta has none) · minutes: 15
- speaker / org: Harald Kirschner, VS Code (Microsoft)
- substance: 3
- lessons: 10
## Gist
Most MCP servers only use "tools", so MCP becomes "just another API wrapper". The spec also has resources, prompts, roots, sampling, dynamic discovery and (in draft) elicitation. Using them makes a connector aware of context and able to ask the user, not only to act. The client side must support them too.
## Ideas the course can use
- Too many tools hurts quality on three axes: too many tools, too many domains, too many repeated calls to finish one job. "Quality over quantity." (→ lesson 10, 15)
- Dynamic tool discovery: a server shows a tool only when it makes sense (demo: a battle tool appears only when a monster is in the room). Fewer visible tools at each moment. (→ lesson 15)
- Resources return a reference (a file link) instead of a giant payload; the model or the user can follow it later. (→ lesson 11, 10)
- Sampling: the server asks the client's model for a completion, with a permission prompt for the user. (→ NEW: who pays and who decides when a connector uses the model)
- Elicitation: a tool asks the human for missing input directly, not through a side chat. (→ lesson 10, human in the loop)
- User controls for tools: per-chat tool pick, named tool sets for a flow (e.g. front-end testing). (→ lesson 10)
- Debugging a connector is hard because the client owns the process; a client that attaches a debugger and shows logs helps. (→ lesson 31)
## Evidence and numbers
- "People are just building API wrappers... everybody goes for tools because that's where the most immediate success is" [00:01:30] (fact candidate: tools-only adoption in clients)
- Research from LangChain names three failure vectors for tool overload [00:03:30]
- Streamable HTTP preferred over SSE to avoid "stateful churn" on servers [00:11:10]
## Against the course
- none found; lesson 10 may stress tools only. It could name the other kinds of things a connector offers (data to read, ready prompts, asking the user).
## Usable material
- Prediction: "A server has 40 tools. What helps most: remove 30, or show tools only when the state allows?"
- Non-code: a connector to a CRM that shows the "send contract" tool only after a deal is approved.
