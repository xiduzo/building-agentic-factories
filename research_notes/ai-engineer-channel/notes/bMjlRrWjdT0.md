# AI Evals for Cross-Functional Teams — Nachiket Paranjape & Swaroop Chitlur Haridas, DoorDash
- id: bMjlRrWjdT0 · url: https://www.youtube.com/watch?v=bMjlRrWjdT0 · date: unknown (2026) · minutes: 16
- speaker / org: DoorDash GenAI platform team
- substance: 4
- lessons: 51
## Gist
DoorDash built a shared eval platform where non-engineers (strategy and operations, product, labeling partners) own quality: they set the bar, annotate, and calibrate the model-judge themselves. The platform went UI first, then API first, then workflow first, so operators point a coding agent at the APIs and build their own annotation screens.
## Ideas the course can use
- Eval is a team sport with roles: strategy/ops set priorities and the quality bar; product turns it into rubrics; operations annotate; engineering supplies APIs, telemetry, datasets, judges. (→ lesson 51; → NEW: who owns quality in a factory)
- An eight-step loop: trace, sample down, annotate with domain knowledge, review, build golden dataset, calibrate judges, monitor, repeat. (→ lesson 51)
- A judge prompt is calibrated against the golden set; an optimiser rewrites it; the platform shows the original and calibrated prompt side by side so partners trust it. (→ lesson 51)
- The prompt owner differs by team: ops in one, product in another, engineering in a third. Org design is part of the factory. (→ lesson 51)
- The platform's job is balancing accuracy, latency and cost; tool and agent access are handled in one central gateway that security can approve. (→ lesson 51; lesson 52)
- Different needs need different evals: session-level judgments, trajectory evals for multi-agent systems, human judgment at scale. (→ lesson 51)
## Evidence and numbers
- "thousands of rows that need to get annotated every week" [00:14:05]; self-serve annotation cut cost per annotation (no figure given) (fact candidate: none; no number)
## Against the course
- none found. It supports lesson 51 and extends it: the people who judge quality are often not engineers.
## Usable material
- Non-code example: a restaurant-menu annotation tool built by ops staff.
- Explanation prompt: why must a judge be calibrated on human-labelled data before it is trusted?
- Prediction: if the judge prompt is rewritten, which score must you re-check first? The agreement with human labels.
