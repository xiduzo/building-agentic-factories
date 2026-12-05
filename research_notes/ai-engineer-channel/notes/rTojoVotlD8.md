# Your LLM App Returned 200 OK. It Was Still Wrong. — Marina Petzel, Datadog
- id: rTojoVotlD8 · url: https://www.youtube.com/watch?v=rTojoVotlD8 · date: unknown (not in meta) · minutes: 18
- speaker / org: Marina Petzel, GenAI advocate, Datadog (vendor)
- substance: 3
- lessons: 31, 27 (also 12, 20)
## Gist
Classic health signals (speed, errors, traffic, load) say a service is up, not that its answer is right. For model apps she adds three layers: cost, safety and quality. The content is a standard checklist with a product pitch at the end.
## Ideas the course can use
- "200 OK" is not a correct answer: up is not right. (→ lesson 31, 27)
- Quality is a spectrum (relevant, accurate, complete), unlike pass or fail; so evaluation is continuous, in live use, because the same input gives different outputs. (→ lesson 27, 31)
- Cost creep has three causes: the context quietly grows, the team swaps to a stronger and dearer model, and repeated identical calls with no cache. (→ lesson 12, 2, → NEW: cost drift)
- Tag every call by feature, user, model and environment so cost has an owner. (→ lesson 31, 12)
- Safety metrics with a zero or near-zero target: personal-data leak rate, injection attempts, jailbreak attempts, toxic output. (→ lesson 20)
- Five quality measures: unsupported claims, relevance, user feedback, completeness, retrieval relevance. (→ lesson 31)
## Evidence and numbers
- Context "4,000 tokens ... to 132" (thousand) with up to "eight x cost increased" [00:03:55] (illustration, numbers unclear in transcript).
- Stronger model "15 times higher per request" than a cheap one [00:05:37] (example; model names garbled, do not cite).
- "70% of the spend sometimes are redundant" with no cache, "from our own research" [00:05:37] (vendor claim).
- Target "more than 80 85% of the positive feedback" [00:13:22] (rule of thumb).
## Against the course
- None found. Content is generic and numbers are loose.
## Usable material
- Prediction: the team raises context size to improve quality; what changes first, quality or cost?
- Non-code: a campaign agent that returns a draft with an invented statistic and a normal status code.
