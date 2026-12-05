# How Many Credentials Should Your AI Agent Have? Zero. — Jim Clark, Docker
- id: ZUZVNKFSmTM · url: https://www.youtube.com/watch?v=ZUZVNKFSmTM · date: unknown (2026) · minutes: 18
- speaker / org: Jim Clark, Docker (sandbox vendor)
- substance: 4
- lessons: 52
## Gist
An agent harness is a simple loop; safety comes from what context and tools flow into it. So give each task its own small sandbox, shaped by the intent of the task, with one gateway that controls which tools it sees and with no credentials inside. Splitting a job into roles with separate sandboxes avoids the dangerous mix of reading untrusted content and holding powerful tools.
## Ideas the course can use
- "The harness is already sandboxed; we are trying to harness the tools and the context flowing in." Safety is a property of access, not of the loop. (→ lesson 52)
- Blast radius: first sandbox was the whole laptop; shrink it to what the task needs. Less access means you can let it run longer unsupervised. (→ lesson 52; lesson 49)
- Newsroom split: researcher (open web, no write tools, notes to a private folder), fact-checker (no network, reads notes, has fact database), reporter (no network, has the publish tool, sees only filtered research). No single stage both reads wild content and holds power. This is a non-code example of role separation. (→ lesson 52; lesson 20; → NEW: untrusted input and powerful tools never together)
- Intent shapes capability: a coding agent that works an hour needs the commit-signing keys for about 2 minutes, so those should not be in the sandbox for the other 58. (→ lesson 52)
- One gateway funnels every tool call: a control point, the harness becomes a parameter, and tools and prompts are disclosed progressively, which also keeps context small. (→ lesson 52; lesson 12)
- Rule of thumb: "how many credentials should be in a sandbox? ... the right answer is always zero." (→ lesson 52)
- Orchestrator's job: for each task choose harness, tools, network rules and resources. Safer per loop because each loop has less access than the whole workflow. (→ lesson 20; lesson 52)
- Exchange identity claims with the company's existing identity provider to get an authorisation grant for the agent, instead of a new consent screen per tool. (→ lesson 52)
## Evidence and numbers
- none quotable; a product named sbx is the vendor tool.
## Against the course
- none found. Complements any lesson on role separation: sandboxes by role, not only prompts by role.
## Usable material
- Prediction/lever: move a dial from "one big sandbox" to "one sandbox per role" and watch the blast radius.
- Explanation prompt: why should the stage that reads the web not hold the publish tool?
- Non-code: newsroom analogy (reporter, fact-checker, publisher).
