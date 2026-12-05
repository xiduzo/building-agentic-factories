# How We Build Effective Agents: Barry Zhang, Anthropic
- id: D7_ipDqhtwk · url: https://www.youtube.com/watch?v=D7_ipDqhtwk · date: 2025 (AI Engineer Summit NY; exact date not in meta) · minutes: 15
- speaker / org: Barry Zhang, Anthropic
- substance: 5 (a decision checklist and a simple definition, both lesson-grade)
- lessons: 6, 7, 8
## Gist
Three ideas: do not build an agent for everything, keep the design simple, and think like your agent. An agent is a model using tools in a loop in an environment; only the tools and the prompt are real design choices. Before you build one, check task complexity, task value, risky capabilities and the cost of errors.
## Ideas the course can use
- Ladder: single call, then workflows (fixed control flow, trades cost and latency for quality), then agents (choose their own path from environment feedback). More agency means more usefulness, and more cost, latency and cost of errors. (→ lesson 8)
- Four-question checklist for "should this be an agent": ambiguous/complex task; value that justifies the tokens; no blocking capability gap; low cost of errors or easy discovery. If you can map the whole decision tree, build it explicitly instead. (→ lesson 8)
- Mitigating high-stakes errors: limit scope, read-only access, human in the loop, but this limits scale. (→ NEW: autonomy dial and cost of error)
- Agent has three parts: environment, tools, system prompt; "the same backbone" across very different products. (→ lesson 6)
- Coding fits because the output is checkable by tests and CI. Verifiability is what makes autonomy safe. (→ lesson 7)
- Think like your agent: everything it knows is a 10 to 20k token context; do the task from that view (screenshot plus bad description, "closing your eyes for three to five seconds"). Ask a model to critique the prompt, tool description and trajectory. (→ lesson 9; → NEW: read the agent's context)
- Open questions: budget-aware agents, tools that improve themselves, sub-agents protect the main context, async agent-to-agent talk. (→ lesson 17)
## Evidence and numbers
- "If your budget per task is around 10 cents ... only affords you 30 to 50,000 tokens" [00:03:30] (fact candidate: budget limits what an agent can explore; check source)
- "10 to 20k tokens" as what the model knows at a step [00:08:41] (fact candidate)
- Sub-agents "protect the main agent's context window" [00:12:53]
## Against the course
- none found. Lesson 8's "lowest complexity" matches.
## Usable material
- Prediction: support desk with 10-cent budget per ticket: agent or workflow? (workflow for common cases).
- Lever: raise the allowed autonomy while cost of an undetected error is shown.
- Diagnosis: agent fails because it lacked screen size or a stop rule in its context.
- Explanation prompt: do one task as the agent, with only its context. What was missing?
