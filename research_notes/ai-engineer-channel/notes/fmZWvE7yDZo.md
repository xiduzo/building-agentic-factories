# UX Design Principles for Semi Autonomous Multi Agent Systems — Victor Dibia, Microsoft
- id: fmZWvE7yDZo · url: https://www.youtube.com/watch?v=fmZWvE7yDZo · date: unknown (meta.json has no date) · minutes: 20
- speaker / org: Victor Dibia, principal research software engineer, Microsoft Research (human-AI interaction; multi-agent framework author)
- substance: 4 (a build order, a test for when multiple agents pay off, and four interface principles; the demo is 3D modelling, but the ideas are general)
- lessons: 19, 36 (also 17)
## Gist
He builds a multi-agent assistant for 3D modelling from scratch, then draws from it. A build order: goal, non-agent baseline, tools, test bed, only then the agent. A five-question test for whether a task needs multiple agents. Four interface principles: let the user discover what the agent does well, show what it is doing, let the user interrupt, and have the system estimate the cost of an action and hand it to the user when needed.
## Ideas the course can use
- Build order: define the goal, make a baseline with no agent, build the tools a human would need, build a test bed, then build the agent. "Your agent is only as good as the tools you give it"; he spends about half of the time on tools. (→ lesson 36, 17)
- Fixed workflow versus autonomous exploration: a workflow suits a task whose solution you know; exploration suits a task where each action changes the state, so you must react. Three marks of the second: autonomy, actions with side effects, long runs. (→ lesson 17)
- Planner plus verifier added to a bare loop, each tested for payoff. The verifier looks at the state after each step and judges "progress or stalled". Gains were judged with a hands-on evaluation tool. (→ lesson 17, 36)
- Five-question test for multiple agents: Does planning help? Can the task be seen from several roles? Does it need much context that can be split? Does the environment change, needing adaptive replies? And the circle picture: tasks that truly gain from multiple agents are a small part of all tasks; more autonomy adds error surface. (→ lesson 17)
- Four interface principles: capability discovery (list what it does reliably; suggest next actions from the current state), observability and provenance (stream the log, tokens, time), interruptibility (pause, checkpoint, roll back, resume), cost-aware delegation (estimate an action's risk or cost; hand over to the person above a threshold; all tool calls look equal to a model unless you add this). (→ lesson 19)
- Academic benchmarks are not your task; build evals tuned to your task. (→ lesson 36)
## Evidence and numbers
- Early data-visualization tool: error rate about "20%" on an older model, about "1.5%" three months later after a newer model and tuning [00:01:40] (fact candidate: model change moved error rate; his own project)
- "Tasks that truly benefit from a multi-agent system" shown as a small circle inside a big one; no number [00:15:48]
- Demo needs 4 hours for a tutorial but "40 or 50 hours" to learn the tool [00:04:58] (context only)
## Against the course
- Lesson 17 (if it frames multiple agents as the natural next step): he says most tasks do not need them, and gives a test. Add that caution.
## Usable material
- PREDICTION: a bare loop, then plus verifier, then plus planner; which step gives the largest gain on a changing-state task?
- LEVER: set a cost threshold above which the agent must ask before acting.
- DIAGNOSIS: an agent writes code that deletes a folder; every tool call looks the same to the model. First wrong place: no cost estimate before the action.
- EXPLANATION: a task with a known solution: workflow or autonomous agent, and why?
- Non-code: a planner, a doer and a verifier for a campaign calendar.
