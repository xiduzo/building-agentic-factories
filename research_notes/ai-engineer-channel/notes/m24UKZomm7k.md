# Don't Let the LLM Drive - Ornella Bahidika and Joel Allou, Microsoft
- id: m24UKZomm7k · url: https://www.youtube.com/watch?v=m24UKZomm7k · date: unknown · minutes: 6
- speaker / org: Ornella Bahidika, Joel Allou, Microsoft
- substance: 4
- lessons: 8
## Gist
A live voice tutor runs a whole lesson reliably because the model does not control the flow. A harness holds a small state machine (intro, teach, check, grade, advance, wrap). Each step gives the model one job. The harness checks the result and decides the next step. "Reliability was never a prompting problem. It's a control problem."
## Ideas the course can use
- Model as talent, harness as director: the model is good at a line, bad at knowing it is on step three of six. (→ lesson 8) [00:00:43]
- Harness decides three things: when the lesson is done, whether the answer was right, what comes next. The model only proposes. (→ lesson 8)
- A "neutral contract" per step: do this one thing and return it; the harness validates and advances state. (→ lesson 8)
- A smaller model works because the harness narrows each step; saves cost, time and latency. (→ lesson 8)
- Rule of thumb: if agent reliability is "a coin flip", take the control flow out of the model. [00:05:36] (→ lesson 8)
- Applies to coding agents, ops runbooks, onboarding flows, not only voice. (→ lesson 8)
## Evidence and numbers
- Large model replaced by a small one ("Haiku 4.5" in place of "4.7" class) [00:03:02] (fact candidate: model names; keep out of lesson text; no measures shown)
## Against the course
- Directly challenges any lesson that lets the model plan its own path. Compare Dougherty (7MiFIhlkBoE): an agent must choose its tools itself. Here the choice is removed on purpose.
## Usable material
- Failure story, generic: "near the demo ... then a real user gets in and halfway through the agent decides it's done, or skips a step, or loops." Diagnosis step: agent declares done early; the fault lies with who owns "is it done".
- Prediction: the same flow with and without a harness; which is cheaper and which more flexible?
- Non-code: a lesson plan as a state machine (a tutor, not code).
