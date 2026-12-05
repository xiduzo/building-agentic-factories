# Evals for High-Stakes AI Agents — Doneyli De Jesus & Annabell Schäfer, Langfuse
- id: obfPzbapMIM · url: https://www.youtube.com/watch?v=obfPzbapMIM · date: unknown · minutes: 54 (workshop)
- speaker / org: Annabell Schäfer and Doneyli De Jesus, Langfuse
- substance: 4
- lessons: 27, 49
## Gist
A workshop on evaluating a customer-facing bank assistant, where a mistake has legal and money cost. The loop is: trace every step, monitor, build a ground-truth set with domain experts, run experiments that change one thing, and score with a mix of model judges and fixed code checks. A change to a prompt triggers a pipeline that must clear minimum scores before it ships. Much of the demo is product-specific.
## Ideas the course can use
- Green dashboards can hide a lie: the agent said it issued a refund, the tool was never called, nothing looked wrong, and the user found out weeks later. Check what happened, not what was said. (→ 27, → 49)
- The loop: trace, monitor, dataset, experiment, evaluate, then feed production back into the dataset. (→ 27)
- Three ways to build ground truth in regulated work: expert curation; shadow runs (people do the process as now, the agent runs in parallel, compare); full human-in-the-loop, then slice off the parts safe to automate. (→ 49)
- Experiments change one thing at a time, so you can read the result. (→ 27)
- Error analysis with experts: sample 10-20% of traces; the expert gives a quick score and a raw comment (about ten seconds each); a model groups the comments into failure categories. Experts do not invent categories. (→ 27)
- Mix model judges and deterministic code checks; code gives the same answer every time, model judges have a non-zero error. Blend them. (→ 27)
- Gate: each score has a minimum; a prompt change triggers a run; a miss blocks promotion. (→ 27, → 49)
- Hard limits go into the eval set as things that must never happen (a bank must never give investment advice). (→ 49)
- Taste versus automation: do not hand it all to a coding agent ("fix my agent, make no mistakes" gives low quality), and do not do it all by hand. Humans keep taste and ground truth; agents do instrumenting, failure grouping, many experiments. (→ NEW: where humans stay in the loop)
- Judge check, in the Q&A: have a person label a sample, tune the judge to match, start with too many false positives and tune down. (→ 27)
## Evidence and numbers
- "the agent never did refund anything. ... the tool was never called" [00:02:40] (failure story)
- "Please fix my agent, make no mistakes" is the low-quality corner of a time-versus-quality chart [00:46:05]
- Demo dashboard: "1,400 interactions ... that didn't need to go to a human" in 7 days at "less than $7" [00:40:32] (demo data, fictional; not a fact)
- Failure categories in the demo: out of scope, informal register, dispute not resolved (illustrative)
## Against the course
- none found. Supports human review as the ground truth; contradicts any idea that a model judge alone is enough.
## Usable material
- DIAGNOSIS candidate: support factory says "refund issued", log shows no tool call; learner marks the step where the claim and the action part ways.
- Prediction: promote a prompt that scores higher on average but below the minimum on one score; ship or block? (block).
- Non-code: shadow run for a finance team: the agent drafts the same month-end report in parallel; compare before trusting it.
- Explanation prompt: why have the expert write raw comments and let a model do the categories?
