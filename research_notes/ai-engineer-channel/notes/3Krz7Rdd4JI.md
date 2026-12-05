# Every Company Is Building Agents That Can't Work Together - Justin Schroeder, Standard Agents
- id: 3Krz7Rdd4JI · url: https://www.youtube.com/watch?v=3Krz7Rdd4JI · date: unknown · minutes: 35
- speaker / org: Justin Schroeder, Standard Agents (launches an open spec for agent runtimes)
- substance: 3
- lessons: 39, 10, 8, 18
## Gist
Businesses keep building their own narrow agents instead of one general agent plus tool servers and skill files, for three reasons: the process is the business and needs control, an agent that can do anything might do anything, and a small agent tuned to one job can be evaluated and is cheaper. The rest of the talk pitches a spec and runtime for packaging such agents.
## Ideas the course can use
- "If an agent can do anything, it might do anything." Restrict tools to the job (a warranty-claim agent gets look-up equipment, attach photos, submit claim, nothing else). (→ lesson 9, 18)
- One business process as one agent: multi-turn, own context, limited scope, so it can be evaluated on its own. A narrow agent can reach a high pass rate because it is only asked one thing. (→ lesson 51, 42)
- Three business needs behind in-house agents: control and repeatable execution, trust in what it does, efficacy (job done well, not model smart). (→ lesson 8, 18)
- Standards exist around the agent (tool, skill, instruction, agent-to-agent, payment) but none for the harness itself; "building an agent is building a harness". (→ lesson 10, 39)
- Two-sided conversation as built-in review: side A produces an asset, side B (a second prompt) checks it and sends it back. (→ lesson 30)
- A tool can be a function, a sub-prompt (one inference call) or a whole sub-agent. (→ lesson 17, 39)
- Pin a specific model to a specific agent for efficacy, with a fallback to a smarter one on failure. (→ lesson 4)
## Evidence and numbers
- Demo: Claude Code generated a battery-warranty agent from a PDF process in "5 minutes and 21 seconds"; prompt-cache hit rate shown as 94 percent [00:30:40, 00:32:12] (vendor demo; weak).
- Claims a prompt-tuning paper showed tuning an agent's prompt beats tuning a model [00:07:39] (not checked; do not use as fact).
## Against the course
- Lesson 8 (workflow or agent) and lesson 39: he calls the whole warranty process an agent, not a workflow, while the course likely draws that line by who owns control flow. Vocabulary clash to note. Also he says smaller cheaper models per job; lesson 4 should stay neutral on model choice.
## Usable material
- Non-code, ready: HVAC warranty claims, crew scheduling, permits, university financial aid, grant administration, housing assignments, payroll, contract review as processes that each become one narrow agent.
- Prediction: "the agent can reach the web and email; which unrelated action might it take?"
- Much of the talk is a spec and product pitch (TypeScript choice, packaging, hooks, effects): skip.
