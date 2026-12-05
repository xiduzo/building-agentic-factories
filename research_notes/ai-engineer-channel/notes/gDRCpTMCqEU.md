# What Technical Due Diligence Finds When the Deck Says "70% Automated" - Soukaïna Abelhad
- id: gDRCpTMCqEU · url: https://www.youtube.com/watch?v=gDRCpTMCqEU · date: unknown (not in meta) · minutes: about 6
- speaker / org: Soukaïna Abelhad, AI tech lead (evaluation in production; earlier built AI tools for investors)
- substance: 4
- lessons: 48, 56, 57, new (judging an automation claim)
## Gist
A genuine measurement is often carried into a conclusion it cannot support. She gives three checks for any "X percent automated" claim: arithmetic (does human labour still grow with workload), definition (what exactly counts as automated, inside what boundary), and evaluation (who judged quality, and do experts agree with the automatic judge). Then compute cost per accepted autonomous task.
## Ideas the course can use
- Claim ladder: AI drafted, edited by humans, approved by humans, no human intervention. "AI attributed" and "autonomous" are different claims. (→ lesson 56; → NEW: reading an automation claim)
- Straight-through rate: end to end with no human inside a named boundary. Ask where the boundary ends: draft, approval or delivery. (→ lesson 56)
- Labour arithmetic: put workload volume next to fully loaded human labour, counting operators, reviewers, trainers, escalation and rework. If labour tracks volume, it is assistance, not removal. (→ lesson 57)
- Review burden moves downstream: more output means more review. (→ lesson 57, 44)
- Automatic grader versus human acceptance: graders run optimistic; "10 out of 10 passed the validation, barely few survived the experts". (→ lesson 48, 56)
- Metric: cost per accepted autonomous task; failures, escalations and rework count as cost. (→ NEW: unit economics lever)
- Warning existed but no process turned it into a gate. (→ lesson 57)
## Evidence and numbers
- Controlled test "55.8% faster" with 95 developers, but a single small task against 12 visible tests [00:00:20] (fact candidate: speed-up claims depend on task).
- High-adoption teams "merged 98% more pull requests", review time up 91%, average pull request 154% larger; 10,000+ developers, 1,255 teams [00:01:13] (observational, not causal; fact candidate: review load grows).
- A grader was "24% point gap" more optimistic than maintainers; 296 AI-made pull requests, four maintainers [00:03:12] (fact candidate: auto-judge optimism).
- A firm's revenue estimate "revised from $220 million to roughly $55 million" before Chapter 7 [00:04:40 approx] (she says insolvency had other causes).
## Against the course
- none found.
## Usable material
- Diagnosis: a deck claims 70 percent automated; learner finds where the claim breaks (boundary, labour, judge).
- Explanation prompt: define "automated" for a report or invoice workflow with a boundary.
- Prediction: workload doubles; reviewer hours go up, flat or down?
- Non-code: finance straight-through processing term.
