# Agents are Robots Too: What Self-Driving Taught Me About Building Agents - Jesse Hu
- id: qqXdLf3wy1E · url: https://www.youtube.com/watch?v=qqXdLf3wy1E · date: unknown · minutes: 18
- speaker / org: Jesse Hu, Abundant (data for coding-agent training); ex Waymo, YouTube, Google
- substance: 4
- lessons: 6, 24
## Gist
Agents share the problems of self-driving cars. The model is about 1% of the work; the rest is body, tools, an offline stack, and feedback loops. Self-driving teams first thought perception was hard and planning easy, and found the reverse; agents show the same pattern when plans meet the real world.
## Ideas the course can use
- "1% versus 99%": the model is a small part; body (tools, terminal, browser, VM), deployment, and the offline stack (simulation, training, monitoring, human feedback) are the rest. Winning self-driving teams had the best offline stack, not only the best model. (→ lesson 6)
- Open loop versus closed loop: an action must return a measured result. A bash command whose output you cannot see or stop early is open loop; close it. (→ lesson 24)
- Time is cut into turns by default (wait, act, wait). Robots sample the world often. The turn design is an implicit choice: easy to reason about, but the agent cannot react to a pop-up or a long process. (→ NEW: turn-based versus continuous agents)
- Choose the action space on purpose: tool calls, or raw characters on a terminal stream, or mouse and keys. (→ lesson 6)
- Stateless to stateful: a VM with a file store means the agent must know the whole world it enters (Slack messages, running processes), and evaluation must model that. (→ lesson 24)
- Copying human examples fails off the path: a browser agent meets a pop-up that never occurred in training and errors cascade. "Actions have consequences." (→ lesson 24)
- Hill climbing: guess, run, hope the metric rises; break scores down by category and triage single failures; feed real logs back into the simulator. (→ lesson 24)
- Code is "lucky": a predefined interface for actions and for telemetry, like a car. Ask this of any new domain. (→ lesson 6)
## Evidence and numbers
- "It took 8-10 years to learn we had it backwards" (description; self-driving perception versus planning) (fact candidate, from the video description only)
- "everybody ... from 2017 to 2020 was really focused on perception models" [~00:14:00] (fact candidate)
## Against the course
- none found. It nuances any "chat turn" picture of an agent: turns are a choice.
## Usable material
- Failure story: browser agent confused by a pop-up that never occurred in training; cascade. Diagnosis step candidate: find where a run left the known path.
- Prediction: add a 10-minute shell command with no visible output; what can the agent not do?
- Non-code: ask "does this domain have a predefined interface and telemetry?" for reports or campaigns.
