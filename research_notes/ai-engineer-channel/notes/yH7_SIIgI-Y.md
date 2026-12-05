# An Agent That Fixes Its Own Mistakes - Saloni Gandhi & Ziwei Guo, LinkedIn
- id: yH7_SIIgI-Y · url: https://www.youtube.com/watch?v=yH7_SIIgI-Y · date: not in metadata · minutes: 39
- speaker / org: Ziwei Guo and Saloni Gandhi, LinkedIn
- substance: 5
- lessons: 34, 31 (also 51, 58, 30, 27)
## Gist
LinkedIn runs a seven-step loop that improves a production agent's prompt: run the agent, grade the traces with a model judge, find root causes of low scores, propose prompt edits, test them on a validation set, ship the winner, then check on held-out data. The second half is the lesson: the loop is only as good as its judge. They measured the judge against human reviewers, found it weak in places, and fixed the rubric, not only the model.
## Ideas the course can use
- The loop: generate traces, judge, reflect (root cause), propose edits, validate, update, hold-out check; the new prompt becomes the baseline; repeat on a schedule. A person reviews before production. (→ lesson 58, 34)
- Ladder of what to optimise, easy to hard: prompt, structured context, whole workflow design, harness code, the optimiser itself. They only do the first rung. (→ lesson 58)
- Root cause has candidates: agent, model, prompt, tool, judge, rubric. The reflection step missed "the judge was wrong" until they added it as an option; before that it blamed the rubric. (→ lesson 31, 51)
- Cluster failing rows by dimension (free), diagnose each row, merge near-duplicate causes into canonical issues, rank by how often each occurs: a scorecard of bottlenecks. (→ lesson 31)
- Judge disagreements are often vague rubric rules, not model errors: plausible vs complete, unclear categories, no partial credit, harmless format differences punished. (→ lesson 27, 51)
- A reflection step can give a convincing explanation of the wrong cause and lead to editing the wrong part. (→ lesson 31)
- Use majority vote over repeated judge runs to cut variance. (→ lesson 51)
- Aim: raise the rate of improvement, not one score. (→ lesson 58)
## Evidence and numbers
- 180 to 200 human reviews compared with the judge: agreement about 55% for score 1, about 57% for score 2, about 80% for score 3 [00:24:48-00:25:37] (fact candidate: a judge is better at spotting good output than separating weak output).
- Of 37 judgments called too harsh, 31 had score 1 [00:27:28].
- After rubric changes, human alignment "from like 57% to like 64%" and mean error "from 0.96 to 0.74" [00:29:09].
- Agreement was lowest on some fields, about 47% to 50% [00:25:37].
- First prompt change produced by the loop landed in production after human review [00:23:57].
## Against the course
- Lesson 58 calls self-improvement unproven; this is a real, modest example: prompt-level only, human in the loop, no claim of gains in the product itself beyond the judge numbers. Fits the "unproven" framing; do not use it as proof of gains.
## Usable material
- Diagnosis: low scores on "preferred job title". Fault could be the agent, a thin profile, or the rubric. The first wrong place is a judge that accepted a plausible title and ignored an omitted signal.
- Non-code: a grader for marketing copy that rewards "sounds plausible"; the loop then tunes toward plausible, not complete.
- Prediction: agree rate of the judge for scores 1, 2, 3; which is highest.
- Recall: why measure the judge before trusting an improvement loop?
