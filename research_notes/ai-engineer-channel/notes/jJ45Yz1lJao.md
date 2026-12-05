# Why should anyone care about Evals? — Manu Goyal, Braintrust
- id: jJ45Yz1lJao · url: https://www.youtube.com/watch?v=jJ45Yz1lJao · date: n/a · minutes: 5
- speaker / org: Manu Goyal, Braintrust
- substance: 2
- lessons: 51
## Gist
Opening talk for the evals track, mostly jokes and a pitch. The one useful idea: model-level scores are not enough to ship; you need evals tied to the real job. Evals let you run most of the iteration offline instead of learning from production, which is slow and risky.
## Ideas the course can use
- Self-driving example: "classification rate went from 98% to 99%" does not tell you whether to put it on the road; you ask whether it avoids pedestrians and obeys the law. Metric must match the job. (→ lesson 51)
- Evals are not only unit tests for regressions; they are a laboratory: do most of the product iteration offline, then ship faster and with more confidence. (→ lesson 51)
- Apply the same metrics offline and to production data, so production examples show what to test next (data flywheel). (→ lesson 51)
## Evidence and numbers
- "do 90% of the product iteration loop before going to prod" [00:02:55] (speaker's claim, no data)
## Against the course
- none found
## Usable material
- Prediction idea: "Accuracy up one point. Ship?" Options include "depends whether the metric reflects the real task".
