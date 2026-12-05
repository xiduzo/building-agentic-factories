# Building Agents Is Trivial Now, Context Is the Next Frontier — Jeff Ng, Unblocked
- id: HvMyYLTfvhg · url: https://www.youtube.com/watch?v=HvMyYLTfvhg · date: n/a (not in meta) · minutes: 13
- speaker / org: Jeff Ng, founding engineer, Unblocked
- substance: 3
- lessons: 11, 16, 45
## Gist
Six months ago an agent needed a team and a quarter; now platforms supply the tax items (state that survives a crash, sandboxes, tracing) and an agent is a model, instructions, tools, skills and a sandbox. The remaining gap is knowledge: his own demo agent, run in the background, recommended re-enabling a setting that had caused an outage, because it never saw the chat thread and the post-mortem ticket. A person normally catches that; a background agent makes it silently.
## Ideas the course can use
- The "taxes" of a production agent: checkpoint and state persistence (a crash loses history, tool calls and loop position; a restart costs tokens and time and may repeat side effects), isolated sandboxes, and tracing across systems. None of them improves what the agent can do. (→ lesson 45, → lesson 22)
- Resuming after a crash can double side effects. (→ lesson 45)
- A small agent definition: model, instructions, tools, skills, sandbox location. (→ lesson 5, → lesson 13)
- At the desk, the human is the context layer: asks questions, catches errors, supplies missing facts every turn. Remove the human and the gap becomes a failure. (→ lesson 11, → lesson 36)
- Access is not understanding: several connectors return raw results and leave the agent to decide what to believe; they flood the window and disagree. A "context engine" returns a reconciled summary scoped to permissions. (→ lesson 10, → lesson 11)
## Evidence and numbers
- The demo: time to first character "3 to 4 seconds" instead of hundreds of milliseconds [00:04:59] (scene detail, not a fact)
- "6 months ago it required a team's effort and basically a quarter to build an agent" [00:00:01] (speaker's claim, unmeasured)
## Against the course
- none found.
## Usable material
- DIAGNOSIS (strong): a background agent enriches a ticket and recommends re-enabling async dispatch. The setting had been turned off after an outage. The fix history was in a chat thread and a post-mortem ticket the agent could not see. First wrong point: the context assembled before the plan (missing sources), not the plan. Non-code twin: a campaign agent re-suggests a channel the team banned after a complaint.
- Prediction: "The agent's plan reads well and cites the code. Who finds out it is wrong?" (nobody, in the background)
- Lever: sources connected vs wrong recommendations (with a gap you cannot see).
- Explanation prompt: why does the same agent do fine at your desk and fail in the background?
