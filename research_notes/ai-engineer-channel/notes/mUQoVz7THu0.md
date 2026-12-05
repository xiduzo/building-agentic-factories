# Why Building an Eval Platform Is Harder Than It Looks — Braintrust
- id: mUQoVz7THu0 · url: https://www.youtube.com/watch?v=mUQoVz7THu0 · date: unknown (2026) · minutes: 18
- speaker / org: Hossein Niazmandi, Braintrust (vendor)
- substance: 2
- lessons: 51
## Gist
Evals start in a spreadsheet and grow through stages: a bespoke UI, a side-by-side experiment tool, then a loop that links production traces back to test cases. The speaker argues this is a systems problem because agent traces are large, nested and need real-time queries. Vendor pitch with a useful maturity ladder.
## Ideas the course can use
- Two pillars of agent quality: evals before production, observability after; both feed one improvement loop. (→ lesson 51)
- The improvement loop: observe failure modes in production, turn them into test cases, iterate offline without new regressions, ship, repeat. Drift makes the loop never end. (→ lesson 51)
- Maturity ladder: spreadsheet (documents only), bespoke UI (PMs join), experiment UI (tweak prompt, model), then production-linked. The gap at each rung: test cases are a curated set, and production is "operating in the blind". (→ lesson 51)
- Agent quality is multi-persona: PMs, domain experts, engineers. Domain experts are "boxed out" of spreadsheet results. (→ lesson 51)
- Coding agents now run the loop; the human reviews which version to ship. (→ lesson 51)
## Evidence and numbers
- "we see teams that are logging a movie's worth of data in each interaction, hundreds of megabytes" [00:12:00] (traces much larger than classic monitoring data)
## Against the course
- none found.
## Usable material
- Prediction: "Which rung of the ladder cannot see production failures?" Offline curated experiments.
- Recall prompt: name the two pillars and what links them.
