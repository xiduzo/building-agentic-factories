# Your agent architecture has a half-life of 6 months — Dan Farrelly, CTO, Inngest
- id: X1kp-ABIIxQ · url: https://www.youtube.com/watch?v=X1kp-ABIIxQ · date: unknown (AI Engineer, 2026) · minutes: 19
- speaker / org: Dan Farrelly, co-founder and CTO, Inngest (durable execution vendor)
- substance: 3
- lessons: 24, 45, 34, 31, 22
## Gist
Split an agent system into three layers by how fast they decay: an execution layer (flow, state, durability, retries; "the brain"), a context layer (models, prompts, tools, memory; changes most), and compute (sandboxes, browsers; "the hands"). Prompts last weeks, models months, execution can last years, so do not couple them. Invest in the execution layer. The talk is a pitch for his product, but the layering is a clear mental model.
## Ideas the course can use
- Three layers with different half-lives: execution (years), context (weeks to months), compute. Couple them and the fastest-decaying layer drags the rest. (→ 24)
- What the execution layer must do: resume after a failure at step 38 without restarting; keep state outside the work (a three-hour run cannot hold state in memory or on disk); mix triggers (cron, events, API, person in the loop, sub-agents); give one trace of the whole run, not only model calls. (→ 45, → 34, → 31)
- A sandbox is ephemeral and stateless by design; using it to hold durable state is an anti-pattern. The execution layer gives the sandbox its sequence and durability. (→ 22, → 45)
- Background agents are not request and response; hundreds of tool calls will include at least one failure, so you cannot debug them without full observability. (→ 33, → 31)
- A loop in a product: a scheduled health check asks a model if things look healthy, a triage agent digs in, a weekly reviewer reads the history and proposes changes to prompts or metrics. (→ 34, → 58)
- Score by outcome events, not thumbs: was the PR opened, was the report saved. (→ 51, → 47)
## Evidence and numbers
- "prompts last weeks ... models, months ... execution can last years" [00:03:11] (speaker's estimate; not a fact candidate)
- "maybe 200 tool calls. You're going to probably guarantee to have at least one failure" [00:11:38] (illustration, not data)
## Against the course
- Lesson 24 treats every harness part as a guess. This talk says one layer (execution) is the stable one. Nuance, consistent with the OpenAI harness talk BInpv7lGp1o.
## Usable material
- Prediction: a 3-hour run fails at step 38 with state held in memory; what is lost? Compare with state kept outside.
- Non-code: weekly campaign report agent, same layers.
- Vendor pitch; keep the layers, drop the product.
