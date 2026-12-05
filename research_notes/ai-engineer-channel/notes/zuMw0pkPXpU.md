# Tool Calling Is Not Just Plumbing for AI Agents — Roy Derks
- id: zuMw0pkPXpU · url: https://www.youtube.com/watch?v=zuMw0pkPXpU · date: unknown · minutes: 25
- speaker / org: Roy Derks, IBM (says he builds a tool platform there, and that he is biased)
- substance: 3
- lessons: 5, 9
## Gist
Agents get most attention, but the first thing that breaks in his agents is the tools. He argues the agent is only as good as its tools, and that tools should be built apart from the agent framework so they can be reused. He compares three ways to host tools and ends with "dynamic" tools, where the model writes a query instead of filling fixed arguments.
## Ideas the course can use
- A tool description works like a system prompt for the model; good tools have a short name, a long description, input parameters and an output schema, so calls can chain. (→ 9)
- Two shapes of tool calling: the application runs the loop itself (many round trips between app and model), or the loop is sealed inside a framework and only the answer comes out. The sealed shape is easy but gives no control over retries, errors or format. (→ 5)
- Keep tool building apart from the agent: define tools once, plug them into any agent. A separate tool layer also holds credentials, authorisation and error handling in one place. (→ 9)
- Too many tools confuse the agent: about 10 is fine, 100 gets "really confused", so you need routers or fewer tools. (→ 9)
- Dynamic tool: give the model a schema and let it write the query (graphql or SQL) instead of one tool per question. Cost: the model sometimes hallucinates syntax; keep schemas small and nesting shallow. (→ 9, or NEW: one broad tool versus many narrow tools)
- Tool chaining: one call finds the country, the next counts customers. (→ 9)
## Evidence and numbers
- "the agent is only as good as your tool" [00:02:56] (claim, no data)
- "if you put in like 10 tools it's probably fine ... a 100 tools ... it's get really confused" [00:22:15] (fact candidate: tool count and confusion; anecdotal, from his own tests)
- Nesting "one level deep is fine", "five levels deep is be really confusing" [00:23:47] (anecdotal)
## Against the course
- Lesson 9 teaches shaping tools; he adds a different option, a broad query tool. This nuances "fewer, narrower tools", not a contradiction. Much of the talk is framework plumbing and a product pitch, so little is lesson-grade.
## Usable material
- Prediction: an agent has 100 tools or 10; which one calls the right tool more often, and why? (context fills, choices blur)
- Non-code: a finance or CRM system offering one "run a report query" tool versus thirty report tools; what could go wrong with each.
