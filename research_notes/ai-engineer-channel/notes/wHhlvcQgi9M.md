# 7 Habits of Highly Effective Generative AI Evaluations - Justin Muller
- id: wHhlvcQgi9M · url: https://www.youtube.com/watch?v=wHhlvcQgi9M · date: 2025-12 (approx) · minutes: 26
- speaker / org: Justin Muller (spoken as "Mohler"), principal applied AI architect, AWS
- substance: 5
- lessons: 26, 31, 51, 27
## Gist
From seeing over 100 evaluation attempts, the speaker says lack of evaluation is the main thing blocking scale, and its first job is to find problems, not to give a score. He gives seven habits: fast, quantifiable, explainable, segmented, diverse, traditional, and a gold standard set. A document-processing project went from 22% to 92% accuracy once the team could see where it failed.
## Ideas the course can use
- The main job of an evaluation is to discover problems; the score is "a far third". If you design for finding errors, you design differently than if you design for measuring. (→ 51, → 31)
- Eval the reasoning, not only the answer: the drilled-hole analogy. A weather summary said "sunny" in the rain; asked to explain, the model said it is good for mental health to be happy. A right answer reached by wrong reasoning is a hidden failure. (→ 31, → 27)
- Prompt decomposition ("multimeter" with a probe at start and end of a prompt): split one large prompt into chained steps and attach an eval to each. Example: a comparison "is 7 less than 5?" was wrong 2 to 3% of the time at scale; replacing that step with ordinary code gave 100%. Ask whether a model is even the right tool for the step. (→ 44, → 8, → 18)
- Semantic routing: a small first step picks easy or hard path; each path gets only its own instructions; removing "dead tokens" raised accuracy. (→ 4, → 2, → 44)
- Seven habits: fast (aim for about 30 seconds: 10 s generate 100 cases in parallel, 10 s judge in parallel, 10 s summarise by category), quantifiable (jitter averages out over many cases), explainable (judge gives reasons, with a rubric), segmented (eval each step), diverse (cover all uses, plus out-of-scope questions), traditional (use plain metrics where output is numeric, plus cost and latency). (→ 51, → 26)
- Slow loops cap learning: a week to get feedback gives four to eight changes a month; seconds gives hundreds a day. (→ 34, → 51)
- Gold standard set is the most valuable work; if a model builds it, you build a system that copies the model's errors. A model-made "silver set" must be checked by a person. (→ 51, → 27)
- Building the 100 test cases forces the team to debate scope (what to answer about taxes), which is product design. (→ 25, → 51)
- Filter: teams that skip a two-hour gold-set exercise ("sounds boring") are running science projects. (→ 51)
## Evidence and numbers
- "accuracy is at 22%... achieved 92% accuracy by January. 90% was their threshold for launching" [00:02:34] (vendor customer story, anonymised; fact candidate with source needed)
- "fixing them were trivial... It was knowing where the problems were" [00:03:19]
- "I have never seen a workload go to scale without evaluations" [00:15:32]
- "30 seconds to run your evaluation framework" as a rule of thumb [00:16:28]
- "a hundred is a rule of thumb" for test cases; 3 or 4 for minor edge cases [00:22:26]
## Against the course
- Lesson 26 stresses pass or fail; he stresses scores and summaries by category. Use together.
- A model as judge is fine for him with a rubric and a human gold set; check lesson 27's stance on model judges.
## Usable material
- DIAGNOSIS (first-hand): a six-engineer project at 22% accuracy with a single end-to-end number and no stage metrics. First wrong part: no per-step eval, so no one knew which step failed.
- DIAGNOSIS (first-hand): weather summary says "sunny" in the rain; the reasoning (be positive for mental health) is where it went wrong.
- DIAGNOSIS: "7 is less than 5" error in a rule inside a long prompt; fix is a code step.
- Non-code: tax questions as an out-of-scope set; essay grading with a rubric is his main analogy.
- Prediction: "A good answer from bad reasoning scores 10 out of 10. What happens at scale?"
