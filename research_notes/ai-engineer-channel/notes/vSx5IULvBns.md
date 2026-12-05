# Always-on agents run production without the on-call tax — Justin Smith, Resolve AI
- id: vSx5IULvBns · url: https://www.youtube.com/watch?v=vSx5IULvBns · date: not in metadata · minutes: 25
- speaker / org: Justin Smith, Resolve AI (vendor)
- substance: 2
- lessons: 36, 42 (also 34, 43, 46)
## Gist
A vendor talk. Faster code writing creates more change in production, and most engineering time already goes to running software, not writing it. The speaker argues for background agents that run on a schedule, on an event, or on a message, in a cloud sandbox, with a shared knowledge system of the environment. Four jobs are shown: deploy watching, scheduled health checks, handoff reports, and a first responder for questions in chat. Mostly a product pitch; the useful part is the split between execution and context.
## Ideas the course can use
- A task is execution plus the context to understand it: loading a dashboard is execution; knowing a metric "smells off" is context. Both are needed. (→ lesson 46, 36)
- Three triggers for a background agent: a schedule, an event stream (deploy, chat message), a message from a person. (→ lesson 34, 43)
- Background work has no owner in any job description: watching deploys, drift checks, capacity reports, recurring health checks. These are good first candidates for an agent. (→ lesson 42, 54)
- Deploy watching with a custom plan: the agent reads the change, decides which signals matter for this change, and checks again later; wait time is chosen by the agent, not fixed. Fills gaps the standard pipeline leaves (flags, infrastructure changes). (→ lesson 28, 34)
- First responder: an agent watches question channels, answers only when confident, and otherwise sends a private message to a person to confirm before it replies. (→ lesson 19, 36)
- The agent lives where the team works (chat), with a UI to inspect tasks and past runs. A person changes the agent's task by talking to it ("make it shorter"). (→ lesson 36, 42)
- A learning system that grows with the environment is called key; models alone are not the limit. (→ lesson 46, 58)
## Evidence and numbers
- "70% of the time from an engineer is not focused just on writing code" [00:01:35] (speaker cites a survey; no source named; weak fact candidate for a lesson on where work goes).
- Claim that token prices go up and limits tighten [00:02:21] (opinion; do not use).
- No measured results.
## Against the course
- none found.
## Usable material
- Non-code: a monthly finance agent that checks that spending against budget still holds a week after a policy change, then stops its own job.
- Prediction: for a release, a fixed 15-minute check or an agent-chosen wait; which catches a problem that appears after 3 days?
- Diagnosis: a flag change nobody monitors causes errors; first wrong place: no step that watches changes outside the pipeline.
