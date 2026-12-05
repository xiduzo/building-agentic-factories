# Guardrails First: Engineering Member-Facing Health AI — Rashi Agrawal, Hinge Health
- id: YXEqC05WEI0 · url: https://www.youtube.com/watch?v=YXEqC05WEI0 · date: 2026-09 (approx) · minutes: 21
- speaker / org: Rashi Agrawal, head of AI and ML, Hinge Health
- substance: 5 (practitioner's account that fits lesson 18 almost point for point, with a launch decision framework)
- lessons: 18
## Gist
For a health assistant that talks to patients, safety is a design decision made before the first token. Rules that must never fail sit in code that runs before the model on every turn. Safety is also a layer that keeps scoring live traffic, and when the design is not enough, a person decides, using five rules.
## Ideas the course can use
- Code above the model: a code layer runs first each turn and makes the irreversible calls (emergency escalation, intent routing for high-stake paths, identity check). The model "never gets a vote on high stake calls". A model, or a model with a system prompt, "is not a guardrail". (→ 18)
- Prompt is not a security boundary: even the labs publish an authority order, and every layer above the user is "one prompt injection away from being overridden". (→ 18, 20)
- Keep data out by design, not by redaction: strip personal health data at ingestion; separate production and non-production with no pipe between; access by role and region. (→ 52, 18)
- Continuous evals: live traffic scored by many automated judges, member thumbs-up/down as "truth signal", sampled traces (100% for high stakes). The bottleneck is people to read signals, not compute. (→ 31, 51)
- Some failures return after each prompt fix; the rate "never hits zero"; a new production failure means a new judge. (→ 31, 51)
- Verify the scorer before changing the agent: a judge flagged a correct caffeine answer as invented (fix the judge); another time a wrong "1,000 mg" answer was correctly flagged (fix the agent). "Judges are software, too." (→ 51, NEW: judge drift)
- Launch decisions: worst case sets severity; severity is not capacity; asymmetric default (hold on safety bugs, ship on polish bugs); calibrate to revealed, not stated, risk tolerance; humans are the constraint; fast follows are committed debt. (→ 18, 53)
- Slogan: "don't policy what you can architect, don't prompt what you can code, don't gate what you can monitor". (→ 18)
## Evidence and numbers
- Cited headlines: a man advised by a chatbot to swap salt for a bromide compound ended in hospital, 3 weeks, level "200 times the safe limit" [00:00:52]; a first independent safety test of a consumer health assistant found it under-triaged emergencies "50% of the times" [00:01:46]; a patient safety group ranked chatbot misuse the top health technology hazard of 2026 [00:01:46] (second hand; each needs a source before use as a fact).
- Judge score steady at 4.9 for weeks, then 4.5 [00:18:00] (worked example, not data).
## Against the course
- None found. It matches lesson 18's "model decides, harness enforces". It adds that the same applies to routing and identity, not only to tools.
## Usable material
- Diagnosis: a member writes about self-harm; the model answers kindly but does not route. First wrong step: emergency detection left to the prompt, with no code layer first.
- Diagnosis: quality score drops from 4.9 to 4.5 and the team rewrites the prompt; the judge was over-calling. First wrong step: trusted the scorer.
- Prediction: five stakeholders, one open safety issue five days before launch: which default? Launch decision rules as a lever with severity versus capacity.
- Non-code: a bank or school assistant; the same top layer for crisis phrases.
