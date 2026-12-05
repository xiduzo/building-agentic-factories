# Building the AI Agent Is Easy. Proving It's Safe Isn't - Jonathan Osborne, NatWest
- id: 5UgnatzpZ9E · url: https://www.youtube.com/watch?v=5UgnatzpZ9E · date: n/a · minutes: 18
- speaker / org: Jonathan Osborne, NatWest Group (UK retail bank; about 19 million retail customers)
- substance: 5
- lessons: 49, 53
## Gist
A bank moving about a third of its chat journeys from scripts to generated answers and agents explains how it earned approval: shrink the surface with a routing funnel, score answers on a vector (safety, task, experience) not one number, validate with humans, calibrate the model-as-judge against them, run continuous evaluation, and release first in shadow mode behind flags.
## Ideas the course can use
- Why agents break old testing: confidently wrong, talked into things (injection), right but unhelpful, non-deterministic; a script's failure surface is bounded, an agent's is not. (→ lesson 49)
- Routing funnel: filter events, deterministic rules, then models only for what needs them, then policy rules. Reasons: access control, auditability, resilience if the model is down, governance (versioned config, change without redeploy). (→ lesson 49)
- A single accuracy score hides things; a 94%-accurate router that is 100% confident when wrong is worse than 85% that knows it. Score as a vector: safety, task, experience, each alarmed alone. (→ lesson 51)
- Judges are generous: same-family judging, mean 0.97 vs humans 0.83, near-zero correlation; a judge that does not separate good from bad is worthless. Changing the judge model alone moved results far; the judge is part of configuration. Use a different model family from the agent. (→ lesson 51)
- Humans disagree too: 95% agreement on bias, 64% on intent understanding; so human match is not always a clear target. (→ lesson 51)
- Continuous evaluation is production infrastructure: sample 5% plus all handoffs, failures, long and angry cases; offline scoring every 4 hours; hard regression gate in CI for any prompt or context change. (→ lesson 51, 49)
- Two instruments: generative parts regress after prompt edits; the classical classifier drifts, watch input feature drift as the canary before F1 falls. (→ lesson 51)
- Shadow mode: new system classifies live traffic while the old one still answers; splits "observe" from "answer"; breaks the deadlock of needing production data to get approval. Then brand by brand, percentage rollout, global flag back to the script, per-backend isolation in seconds. (→ lesson 49)
- Human feedback as a gate: handler must say why before a rerun; yielded 14,000 labels. (→ lesson 51)
## Evidence and numbers
- 100,000 conversations a day; 83% pass overall, 97% happy path, 76% edge cases, 43% topic changes [00:08:03, 00:08:15] (111 conversations, 37 journeys, 3 scorers each) (fact candidates)
- Judge vs human on 14,000 complaint cases: judge mean 0.97, human 0.83, correlation almost zero
- Two biggest failure causes in validation were engineering issues, not the model
## Against the course
- Nuance for any "LLM judge scales evals" lesson: judge needs calibration, different family, and can silently change.
## Usable material
- Diagnosis: headline pass 83% while topic changes pass 43%; first wrong place: the single average.
- Diagnosis: judge model swapped, scores fell far, nothing else changed.
- Diagnosis: customer asks about overpaying then switches to closing the account; agent applies the wrong deal's 10% rule.
- Prediction: given shadow mode, who sees the agent's answer? (nobody; the script answers).
