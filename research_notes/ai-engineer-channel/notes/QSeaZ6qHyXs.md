# Claude Managed Agents Q&A: Evals, CI/CD and Multi-Tenancy (Part 4 of 4) — Anthropic
- id: QSeaZ6qHyXs · url: https://www.youtube.com/watch?v=QSeaZ6qHyXs · date: unknown (2026) · minutes: 19
- speaker / org: Anthropic engineers (names not given in transcript), workshop Q&A
- substance: 3
- lessons: 51, 45
## Gist
Audience questions about a hosted agent service: configuration as code in CI, how the vendor runs evals on each model release, how to isolate customers, how to keep a long agent responsive, and review of agent-written code. Several answers are product-specific, but the shape of the answers carries over.
## Ideas the course can use
- Agent definitions (prompt, model, tools) live as files in the repository and CI updates the hosted resource on each change; copies can be synced to many workspaces. (→ lesson 45)
- The vendor re-runs large eval sets (thousands of sessions in parallel in the cloud) at each new model release in order to remove harness assumptions that are no longer needed. The harness has parts that age. (→ lesson 51; → NEW: remove scaffolding when the model improves)
- Eval advice: "get high quality data"; a model can write an eval, but "garbage in, garbage out"; early vendor evals "got 100%, but what does that mean"; build the dataset from historical sessions and score them. (→ lesson 51)
- Tenant isolation options, from weak to strong: one agent per customer with a session tag (customer id), one workspace per customer, one organization per customer. Legal data separation means separate workspaces. Keep a mapping of customer to agent. (→ lesson 52; → lesson 45)
- Long runs: define an exit criterion (rubric) and let the agent iterate; status through an event stream or a custom "report progress to a human" tool. (→ lesson 45)
- Messages queue while the agent works, but a pending custom-tool result blocks input (a 400 error); a coordinator agent that delegates the waiting work to a sub-agent stays free to chat. (→ lesson 45)
- Code review bottleneck: agent-written code explodes the pull request count; run many review sessions per PR, and a QA agent that runs the app in a sandbox. Presented as "partially an open question". (→ lesson 49)
## Evidence and numbers
- "spin up 10,000 sessions" in parallel for evals [00:03:15] (illustrative)
## Against the course
- none found. The "100% score that means nothing" remark supports lesson 51's warning on weak tests.
## Usable material
- Diagnosis candidate: an eval returns 100% at first. First wrong part: the dataset/problem set-up, not the agent.
- Prediction: "A customer needs legal data separation. Which isolation level?" 
- Product-specific; no failure story beyond the above.
