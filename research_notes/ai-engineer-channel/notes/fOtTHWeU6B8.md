# How Zapier Builds AI Products and Features with the Help of Braintrust: Ankur Goyal & Olmo Maldonado
- id: fOtTHWeU6B8 · url: https://www.youtube.com/watch?v=fOtTHWeU6B8 · date: unknown (2024) · minutes: 15
- speaker / org: Ankur Goyal (Braintrust), Olmo Maldonado (Zapier)
- substance: 3
- lessons: 51
## Gist
Zapier built an AI builder that turns a prompt into an automation. They went from seven manual unit tests to 800+ evals run on every merge request and continuously. When they swapped to a faster model, evals showed scores fall below 80%, and they traced the drop to prompts tuned to the old model.
## Ideas the course can use
- Product managers write the priority list (p0 cases) that becomes the eval suite: evals are a product question as well as an engineering one. (→ lesson 51)
- Seed evals with synthetic data from an internal account, then add custom graders, some logic-based, some model-based. (→ lesson 51)
- Run the suite on every merge request and on a schedule, and alert on regressions. (→ lesson 51)
- A model swap is a change that needs a re-run: the new model "forgot" the system prompt in 22 cases; prompts over-tuned to the old model had to be relaxed. (→ lesson 51; → NEW: model swap as a regression source)
- Moving from single-shot to a chat agent with tools hid the critical path until tracing showed each call. (→ lesson 51)
## Evidence and numbers
- "we just had seven unit tests ... now we have over 800" [~00:09:00] (fact candidate: coverage growth after evals)
- "improve nearly 300% of our accuracy" [~00:09:30] (self-reported; not a sourced benchmark)
- Scores were "80% or better" before the model swap, below 80% after; latency 14 seconds to 3 seconds after fixes [00:13:08+]
## Against the course
- none found. It supports the course view that quality needs a test set, not a feeling.
## Usable material
- Diagnosis step: scores fall after a model swap. The fault is not the new model but old prompts written for the previous model (22 regressions all showed the system prompt being ignored). Learner must pick the part (prompt layer) that went wrong first.
- Prediction: "You switch to a faster model with the same prompt. What happens to scores?" Options: same, better, worse in a pattern.
