# Engineering Better Evals: Scalable LLM Evaluation Pipelines That Work — Dat Ngo, Aman Khan, Arize
- id: spvXj9tnWAQ · url: https://www.youtube.com/watch?v=spvXj9tnWAQ · date: n/a · minutes: 24
- speaker / org: Dat Ngo, AI architect, Arize AI (observability and evals vendor); Aman Khan listed as co-speaker
- substance: 4
- lessons: 51
## Gist
Observability says what the system is doing; evals are "a clever word for signal" because nobody can read every trace. Use a toolbox, not just a model judge: code checks, small classifier models, human feedback, and a golden set to calibrate the judge. Evals work at several levels (call, workflow, control flow, whole session) and for agents mean failure-mode analysis and trajectory checks. Two loops: improve the app, and improve the evals.
## Ideas the course can use
- Eval toolbox: model judge, small encoder classifier (about 10x cheaper, 1-2 orders of magnitude faster), code and regex checks, JSON parse, user feedback, human labels. (→ lesson 51)
- Calibrate the judge on a golden set you graded yourself; scale comes from the judge, quality from the golden set. (→ lesson 51)
- Second loop most teams skip: annotate some results, collect where the eval itself was wrong, rewrite the eval prompt. (→ lesson 51)
- Velocity: four iterations a month beats two. (→ lesson 51)
- Eval at different zoom levels: one call, a workflow, control flow, a whole session ("was the customer frustrated"). Conditional evals: if control flow went wrong, skip the evals downstream. (→ lesson 51)
- For RAG every arrow is an eval: retrieval relevance (context vs query), answer vs context, answer vs query. (→ lesson 51)
- Agent evals: ask about failure modes across many runs, not one trace; compare paths (component 4 then 2 then 3 scores low because 4 needs 3). Trajectory eval vs a reference path, graded by model or by exact match. (→ lesson 51; diagnosis)
- Do not use out-of-the-box evals: "out of the box evals, out of the box results". (→ lesson 51)
- Guardrails vs evals: a guardrail is a second system, costs latency and complexity, covers known knowns like a unit test; when it fires, fix the first system (prompt, orchestration) first. (→ lesson 49, 51)
- Trace context propagation across services so async and multi-service runs show up as one trace. (→ lesson 51)
## Evidence and numbers
- "Duolingo ... about 20 evals per trace" [00:01:47] (customer scale claim by a vendor)
- Confidence for model judges: use token log probabilities where exposed.
## Against the course
- Nuance: guardrails are not the first fix. Also "LLM as judge" is only one tool among several.
## Usable material
- Diagnosis: agent scores well on path 1-2-3 and poorly on 4-2-3; first wrong place: step 4 runs before the step it depends on.
- Prediction: "Guardrail blocks many outputs. Where do you look first?" (the main prompt)
- Non-code: judging a customer session for frustration.
