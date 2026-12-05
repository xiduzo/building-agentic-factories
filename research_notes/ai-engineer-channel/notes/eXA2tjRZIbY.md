# The 6 Pillars of an Agentic Harness for Production — Varun Krovvidi, Resolve AI
- id: eXA2tjRZIbY · url: https://www.youtube.com/watch?v=eXA2tjRZIbY · date: unknown (not in meta.json) · minutes: 21
- speaker / org: Varun Krovvidi, Resolve AI
- substance: 3 (a good account of why a model alone fails on one-right-answer work; product demo at the end)
- lessons: 18, 24
## Gist
Pointing the biggest model at production data demos well but cracks as it scales across use cases and teams. Krovvidi lists the cracks and six harness parts that answer them: model orchestration, context engineering, causal reasoning, governed actions, a learning system, and evals. The domain is fixing live software, but the failure modes are general.

## Ideas the course can use
- Generation tasks have no fixed outcome in mind, so euphoria; tasks with one correct answer bring disappointment, "the last mile ... the single longest mile". (→ lesson 26)
- Models give "coherent answers, but not causality"; they agree with you if you push. The harness must demand a chain of evidence, and say so at low confidence when none exists. (→ lesson 26, → NEW: evidence chains and ruled-out theories)
- The report shows rejected theories next to the root cause (a coincident outage was ruled out). Showing what was ruled out helps a reviewer. (→ lesson 48)
- Too much context makes the model over-explore and invent hypotheses; too little makes it under-explore. The goal is "the precise amount of context", whatever the store. (→ lesson 16)
- Match the model to the task: one workflow holds hundreds of task types; different models suit different ones; so the harness must re-evaluate as models change. (→ lesson 24)
- Deletion is "a feature not a bug": the model may judge removal the cleanest fix, so give least-privilege access. (→ lesson 52, → lesson 18)
- Learning loops: the 100th investigation should have the context of the first; user thumbs-up and steering count as evals. (→ lesson 16)
- Five eval kinds: positive signal, negative signal, trace the path, score against how a best engineer would do it, and calibration of stated confidence. (→ lesson 26)

## Evidence and numbers
- "70% of our time is spent ... running and fixing software" [00:01:35] (his claim about engineering time; no source given).
- A show of hands: few can say 90% of on-call work is done by AI [00:00:01] (a room poll).
- "models are specifically designed to give you coherent answers, but not causality" [00:09:29].
- Code is easy for AI because it is "self-documenting", "modular" and "single domain" [00:01:35] (reasoning, not data).

## Against the course
- Lesson 24 says harness parts are guesses to remove as models improve. He lists parts such as anchoring-bias control and causal-chain demand as lasting needs, and says the model-orchestration part is a "treadmill" that keeps growing. This is a counterexample to "parts shrink".

## Usable material
- Diagnosis: an alert fires during a cloud outage at another company; the agent blames the outage because it fits. Find the step where the work first went wrong (no check of the evidence chain).
- Non-code: a finance analyst agent explains a revenue dip; require the chain of events, and list theories it ruled out.
- Prediction: when you push the agent with "is it the outage?", does it keep its answer? (It should only if it holds a chain of evidence.)
