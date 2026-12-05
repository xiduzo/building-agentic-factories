# Building Reliable Agentic Systems - Eno Reyes
- id: bjNYEc908oQ · url: https://www.youtube.com/watch?v=bjNYEc908oQ · date: unknown · minutes: 18
- speaker / org: Eno Reyes, Factory (coding "droids")
- substance: 4
- lessons: 6, 18, 46
## Gist
Three parts of an agent: planning, decision making, and grounding in an environment. For each, the speaker lists techniques from control and robotics and states a trade-off. His main stance: hard-code more logic than is fashionable, because reliability today beats generality.
## Ideas the course can use
- Planning: pass intermediate reasoning along plan steps so choices converge (a Kalman-filter idea). Cost: an early mistake spreads. (→ lesson 6)
- Finer subtasks give more control but add more decisions for the model. (→ lesson 6)
- Replan from live feedback (model predictive control) when people or data change during a long run. (→ lesson 18)
- Explicit plan criteria: define what a good plan or start state looks like and check plans with fixed logic. Many drop this for generality; he advises keeping it. (→ lesson 6)
- Decision quality: sample many, pick by consensus (costs more); write a checklist of what "left" and "right" mean; fine-tune for out-of-distribution decisions; simulate paths. (→ lesson 46)
- Build tools for repeated chains (run tool, parse, transform) so the agent does not rediscover them every time. (→ lesson 6)
- Process feedback before the model sees it: for CI logs, pull failing tests and add a short explainer of the rest. (→ lesson 6)
- The model is poor at criticising itself; it is good at obeying "now critique". (→ lesson 46)
- Bounded exploration: gather context first, but the right stopping point is hard to know and needs evals. (→ lesson 18)
- Human guidance at chosen points lifts reliability "from 30 or 40% to 90 or 100%" [00:16:21]. (→ lesson 18)
## Evidence and numbers
- "from 30 or 40% reliability to 90 or 100%" [00:16:21] (fact candidate: effect of human checkpoints; no data shown)
## Against the course
- Advice to hard-code plan checks and logic runs against any "let the model decide" framing; says so openly ("a lot of folks may not like to admit that"). Check lessons 6 and 18 for tone.
## Usable material
- Failure mode: error propagation through shared reasoning; a simple early mistake in a plan of hundreds of steps. Diagnosis step: find the first wrong step in a long plan.
- Prediction: add more subtasks; does accuracy per step rise or fall?
