# Deploying AI Inside a Bank Is Not an Engineering Problem — Paden Gayle, Applied AI Engineers
- id: 3ZlQk4-knWM · url: https://www.youtube.com/watch?v=3ZlQk4-knWM · date: unknown · minutes: 15
- speaker / org: Paden Gayle, founding forward-deployed engineer (earlier Bloomberg, Google, Accenture)
- substance: 4 (week-one decision checklist, authority ladder, evidence pack; non-code)
- lessons: 53, 49
## Gist
A hypothetical bank "document exception assistant" has a good demo and a good model and still does not ship, because security, data owners and risk reviewers were never asked. His claim: discovery is the engineering. Find the owner of each decision in week one, scope by shadowing the real work, give the system the least authority that solves the problem, and prepare an evidence pack from sprint one.
## Ideas the course can use
- Four decisions a deployment depends on, each needs a named person: data (who owns, who may approve this use), model risk (which review applies, who owns it after launch), third-party risk (the dependency chain), audit (what is needed to rebuild a consequential action). (→ 53, 52)
- "An unnamed owner becomes a specific task": draw the owner chart and look for the question mark. (→ 53)
- Shadow, draft, shrink: follow the real flow; write the spec as three plain lines; take it to sponsor and control owners who cross things out. (→ 42, 55, 56)
- Authority ladder: suggest, draft, act with approval, act. Start at the lowest rung that creates value, collect evidence, then give more. Each rung changes the consequence of an error and which control must work. (→ 49 gate by consequence)
- "A review button only helps if the person can actually check the work": the reviewer needs the source evidence and visible uncertainty. (→ 48, 49)
- Evidence pack of five files: intended use, data lineage, failure modes with detection and fallback, results by segment, controls with thresholds and owners. Keep inputs, model version, configuration, output and reviewer action, because calling the model again may give a different answer. (→ 53, 51)
- Report errors by segment (clean documents, scans, rare exceptions, new types); an average hides a weak group. (→ 31, 51)
## Evidence and numbers
- Friday checklist of five questions; "four or five yeses suggest a credible path ... zero to two means resolve decisions before committing" [00:13:12-00:14:00] (his own heuristic, not data).
## Against the course
- Nuance for lesson 49: human review "does not guarantee approval and does not determine a regulatory category on its own" [00:10:51]. Do not teach "human in the loop" as a pass.
## Usable material
- Diagnosis (hypothetical, labelled as such): the demo worked, the model was fine, and the project did not ship; clues: no named risk signer, data owner never heard of the use. Learner finds the first step where the work went wrong: scoping before discovery.
- Prediction: given four versions (suggest, draft, act with approval, act), which one ships first?
- Explanation prompt: write the failure path for "invents an exception": detection, fallback, owner.
