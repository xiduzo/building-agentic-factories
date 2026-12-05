# MCP = Mega Context Problem - Matt Carey
- id: YBYUvGOuotE · url: https://www.youtube.com/watch?v=YBYUvGOuotE · date: n/a (not in meta) · minutes: 23
- speaker / org: Matt Carey, MCP and agents, Cloudflare
- substance: 4
- lessons: 9, 10, 15, 22
## Gist
Giving an agent a whole API as tools blows the window. Splitting into many product servers helps context but leaves gaps and puts the choice on the user. Three ways out: a CLI (needs shell), tool search (loads a few tools by keyword), or code mode (the model writes code against generated types). The risk of code mode is running untrusted code, so the real work is a sandbox with programmable guardrails. "Code is a very compact plan."
## Ideas the course can use
- Progression of connector designs: bundled tools in each agent, then shared standard servers, then too many tools, then split servers, then progressive discovery. (→ lesson 10, → lesson 15)
- Three routes to progressive discovery with their price: CLI (needs shell), tool search (still keeps the loaded tools in the window, "2,100 tokens and only 500 used"), code mode (needs a sandbox). (→ lesson 15)
- Types are a compact way to describe inputs and outputs; the API spec stays the single source of truth. (→ lesson 9)
- Running model-written code was once a vulnerability; now there are cheap sandboxes. Demo: secrets absent, no internet by default, one switch (or a function with a domain list) grants access. (→ lesson 22)
- Server side: if agents write code, your API must survive loops across parallel sandboxes: rate limits matter. (→ lesson 18, → lesson 41)
- Saved scripts: a user keeps the code the agent wrote, runs it on a schedule, the agent repairs and resaves it when it breaks. (→ lesson 14, → lesson 34)
- Stateless clients and many agents per person will push agent loops to the cloud. (→ lesson 41)
## Evidence and numbers
- "2.3 million tokens" for the API spec; "something like 1.1 million tokens" as tools [00:03:10] (vendor figures, same case as talk 8txf05vVVl4)
- "About 2,600 API endpoints" [00:04:01]; "16 servers very quickly" [00:04:01]
- Code mode gives the "entire API in a thousand tokens" [00:22:06] (vendor claim)
- A product suite with "six tools" against "30 endpoints" shows split servers leave gaps [00:04:01]
## Against the course
- Lesson 9 and 15 present fewer tools and lazy tools as the fix; this adds that tool search keeps a loaded set in context and code mode trades context for a security duty. Fits lesson 22.
## Usable material
- DIAGNOSIS: a user asks the agent for something the split servers do not cover; the agent says it cannot, or improvises; first wrong point is the server split, not the model.
- Prediction: "An agent may run code it just wrote, without review. What must the environment be unable to do?"
- Non-code: a person wants a daily competitor price check saved as a script that the agent fixes when the site changes.
- Overlaps with talk 8txf05vVVl4 (same team, same numbers): count it once as evidence.
