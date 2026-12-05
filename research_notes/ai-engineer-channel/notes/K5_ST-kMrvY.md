# Stop Paying LLM Prices for Yes-or-No Answers — Chinmay Goyal, Glean
- id: K5_ST-kMrvY · url: https://www.youtube.com/watch?v=K5_ST-kMrvY · date: unknown (not in meta) · minutes: 16
- speaker / org: Chinmay Goyal, software engineer, Glean (talk promotes a vendor's decision model)
- substance: 3 (strong general rule and rollout practice; the numbers are vendor-run)
- lessons: 4, 47
## Gist
Most steps in an AI product are bounded decisions (classify, route, rank, check a citation), not free-text generation. Using a small decision model that returns a label with probabilities was faster, cheaper and more consistent than a general model at several such steps. The talk ends with a simple rule for when to use one.
## Ideas the course can use
- Split steps into "output can be listed in advance" (pick from options) and free-form generation; use the cheapest tool that fits the first kind. (→ lesson 4, 47)
- A decision step returns probabilities, so thresholds can be tuned per customer rather than fixed. (→ lesson 4)
- Fine-tuned classifiers need retraining when labels change; a prompt-driven decision model only needs a prompt edit. Rule: stable labels and high volume, fine-tune; changing labels, prompt-driven. (→ lesson 4)
- Time-boxed steps: a follow-up suggestion had a 1.5 to 2 second limit, so latency decides which tool is usable. (→ lesson 47)
- Rollout discipline: a golden eval set wherever intelligence is used, weeks of soak inside the company, then A/B with customers. (→ NEW: rolling out a change safely)
- Citation check ("does the cited document support the claim?") is a bounded yes/no and fits the judge step; consistent results mean fewer reruns. (→ lesson 4 and checks lessons)
- Guardrail logs: programmatic checks on model output found invalid outputs (wrong language, broken rules) about one time in ten with a general model. (→ NEW: output checks)
## Evidence and numbers
- "most AI product steps are bounded decisions and not generation problems" [00:00:38]
- Query classification: decision model "nearly doubles" a base open model's quality and reaches about 90% of a fine-tuned one [00:04:04] (vendor test bed)
- Expert routing: "almost 8x reduction in latency" [00:05:12]
- Follow-up ranking: valid answer inside the time limit in 99.2% of cases vs almost 90% [00:07:32]; zero invalid outputs vs about 10% [00:08:21]
- Citation judge: only one of 28-30 cases differed between runs [00:11:18]
- Security classifier step: recall from 31.5% to 90.2% [00:13:53]; savings "far more than 50%", counting two or three engineers [00:14:09]
- Rule: "can the output be listed in advance? If no ... free form" [00:14:52]
## Against the course
- Lesson 4 says model and effort are the dials; this talk adds a third choice, a different kind of model for decision steps. Prompts were "somewhat different" between the compared runs, so the comparison is soft.
## Usable material
- Prediction: "Which step needs the big model: pick one of five experts, or write the answer?"
- Diagnosis: slow reply because routing used a free-text model for a five-way choice.
- Non-code: sort support emails into six queues; check that a quote appears in a source.
