# Shipping AI That Works: An Evaluation Framework for PMs
- id: 2HNSG990Ew8 · url: https://www.youtube.com/watch?v=2HNSG990Ew8 · date: n/a · minutes: about 85 (workshop with Q&A)
- speaker / org: Aman Khan, Arize (observability and eval vendor)
- substance: 3
- lessons: 51 (also 26, 49)
## Gist
A product-manager workshop. Build a small multi-agent trip planner, trace it, save prompts, run two prompt versions over a dataset, score them with a model as judge, then check the judge against human labels. The judge matched the labels "almost not at all", which is the point: the judge also needs an eval. Pitch for the vendor's tool, with a few general lessons.
## Ideas the course can use
- Evals versus software tests: software is deterministic, agents are not; an agent can take many paths; agents depend on your data, so the eval must too. (→ lesson 51)
- A judge prompt has four parts: role, the text to judge (context), the goal, and the labels with definitions. (→ lesson 51)
- Ask a judge for a label (friendly, robotic), not a number; map labels to scores afterwards. Models are poor at numeric scales. (→ lesson 51)
- Evaluate the evaluator: put human labels on a dataset, then score the judge against them; expect five or ten rounds of rewriting the judge prompt. (→ lesson 51)
- Judge output varies between runs; lower the temperature or run it several times and measure the spread. (→ lesson 51)
- Trace view of a multi-agent system: parallel helper agents (budget, local, research) feed one itinerary agent. Seeing the structure helps a non-coder. (→ lesson 8-ish; check outline)
- Test the parts and the whole: change one component, check it; replay a prompt chain. (→ lesson 51, 31)
- "Eval as the new requirements document": hand engineers an eval and a dataset instead of a PRD. (→ lesson 26, 51)
- Datasets grow with hard (borderline, subjective) cases; production examples feed back into development. (→ lesson 51)
- Self-driving story: first autonomy lasted one block; then straight roads worked; then a left turn broke it. You widen the covered cases step by step. (→ lesson 51)
- A product owner should own the data and labels, and may own the prompt. (→ lesson 53)
## Evidence and numbers
- Judge versus human labels on friendliness: "almost not at all" agreement, one match [00:51:50 approx.] (one live demo, tiny sample; no number).
- Cites leaders of two big model makers saying models hallucinate and evals matter [00:06:30 approx.] (claim by speaker, from a conference; unverified).
## Against the course
- none found. The speaker treats model-as-judge as the main scalable method; talks like the Pydantic one prefer deterministic checks when possible. Note the split.
## Usable material
- Diagnosis: the judge says "friendly", humans say "robotic". First fault: the judge prompt, not the agent.
- Prediction: asking a judge for a score from 1 to 5 versus a label; which is steadier?
- Non-code: a campaign tone check judged by a model, then checked against a brand editor's labels.
- Recall: four parts of a judge prompt.
