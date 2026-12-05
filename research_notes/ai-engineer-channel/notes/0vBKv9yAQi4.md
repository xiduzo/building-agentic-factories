# The Agent Development Life Cycle — Zack Reneau-Wedeen, Sierra
- id: 0vBKv9yAQi4 · url: https://www.youtube.com/watch?v=0vBKv9yAQi4 · date: unknown (meta has none) · minutes: 19
- speaker / org: Zack Reneau-Wedeen, Sierra (customer-service agent platform)
- substance: 3
- lessons: 42, 51
## Gist
Most of the talk is stories (a computer-vision career, a customer case). The idea that matters: an agent is a product, so it needs its own life cycle like software, but built for a non-deterministic, slow, costly, creative component. A real reported conversation becomes an issue, then a test, then a release, so the agent gains tests and improves every day without getting worse.
## Ideas the course can use
- Agent development life cycle: feedback from production leads to an issue, the issue to a test, a passing test to a release. The test set grows from a handful to thousands. A one-line loop for the "improve without regressing" idea. (→ lesson 51; → lesson 42)
- "Every agent is a product": a drag-and-drop build is not enough; it needs a developer platform and an operations view of every conversation and live reports. (→ lesson 42)
- Model strengths and weaknesses: code is deterministic, fast, cheap, rigid; models are flexible and creative but non-deterministic, slow and costly. Use the model where flexible, call plain software where exact. (→ lesson 36)
- Improvement can mean doing more, not only fixing mistakes: the brand gives each agent a budget to delight customers (for example sending an item from a shop). A budget as a deliberate policy lever. (→ lesson 46; → NEW: discretionary budget for agents)
- Slot-machine feeling: works five times, not the sixth. Non-determinism is part of the job. (→ lesson 51)
- The same agent across channels like responsive design: one platform, one agent, adapting to chat or voice. (→ lesson 42)
- Change comes from outside too: model upgrades, new model types. A life cycle absorbs them. (→ lesson 51)
- Feel for the model: imagine you got only the transcript with a few hundred ms of delay and had to answer at once. (→ context lessons)
## Evidence and numbers
- Agent grows "from a handful of tests at launch to hundreds and then thousands" [~00:11:00] (claim, no figure to cite)
- Customers with "hundreds of thousands" of requests up to "tens of millions" [~00:12:00] (scale anecdote)
## Against the course
- None found.
## Usable material
- Diagnosis: an agent fixed a refund error, then broke sizing advice; first wrong step is no test created from the report.
- Non-code: customer-service replies are the factory work here (no code).
- Explanation prompt: why does every reported mistake become a test before the fix is released?
