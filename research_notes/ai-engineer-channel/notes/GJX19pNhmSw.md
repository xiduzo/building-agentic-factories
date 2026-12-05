# FinOps for AI Agents: Who Spent All the Tokens? — Tisha Chawla & Susheem Koul, Microsoft
- id: GJX19pNhmSw · url: https://www.youtube.com/watch?v=GJX19pNhmSw · date: unknown · minutes: 21
- speaker / org: Tisha Chawla and Susheem Koul, Microsoft
- substance: 4
- lessons: 47
## Gist
They argue that cost control for agents must sit at the level of the run, not at the model gateway. A gateway sees single requests and can only route or stop; it cannot see a loop, a growing context or a swarm of sub-agents. Their design is an out-of-band control plane that attributes cost to runs, keeps a ledger, and either steers the agent (shorter outputs, trimmed context) or halts it only as a last resort.
## Ideas the course can use
- "Token maxing" to "value maxing": a bill that cannot be traced to a run, agent or person is the first problem. (→ 47)
- Control surfaces changed by era: seat limits in the interface era, auto-scaling in the cloud era; in the agent era cost arises at each model call, and nothing controls the code that makes calls. (→ 47, → 45)
- Four first principles: the token is the unit of cost (and so of value); cost arises at the model-call boundary; attribution (which agent run made this call) is needed to control anything; steer first, halt on a budget cap only as a last resort. (→ 47)
- Gateway limits: tools that route and cap at the request level cannot see loops between agent and tool, sub-agents spawning more agents, or context growing. Control must be at the run. (→ 47, → 45)
- Budgets by group (cohort), not only by agent or run; roll-ups. (→ 47)
- Steer versus halt: if used budget and spending speed predict an overrun, add an instruction to be shorter; cut a retrieval tool from 20 chunks to 5 when the model never uses the later ones; compact context; detect loops and lack of progress. (→ 47, → 45)
- Preview mode: run policies without enforcing them, to tune thresholds on real traffic before turning them on. (→ 47, → 44)
- Allowed actions are declared by the developer, so the control plane cannot do random things to the agent. (→ 45, → 41)
## Evidence and numbers
- "Average spend goes down by almost 78%" with the full policy suite on two open-source agent projects; completion up from "67% to roughly 96%" versus plain throttling [00:17:40, 00:19:17] (their benchmark, own project; weak; do not use as fact without source).
- A big company's "AI budget ... exhausted within 4 months" and others who "ran into hundreds of millions of dollars within just months or days" from runaway loops [00:01:47] (news they cite, no source named).
## Against the course
- none found. They say simple throttling "will kill your agent runs, no matter what"; a lesson that treats a hard cap as the cost lever should add steering.
## Usable material
- Failure pattern (second-hand, from news): runaway loops that exhaust a budget in days. Pair with the Meta talk (retry spiral) and the AWS tips (cap loops).
- Test bench: a research agent with a search tool allowed to search as many times as it wants, feeding a summarizer. Natural lever: budget against completion, with halt versus steer.
- Prediction: "A run is 60% through its budget and spending is speeding up. Halt or steer?"
