# How Netflix Evaluates AI When There's No Right Answer - Cameron Wolfe, Netflix
- id: zLc8zeGeNaY · url: https://www.youtube.com/watch?v=zLc8zeGeNaY · date: unknown · minutes: 18
- speaker / org: Cameron Wolfe, staff research scientist, Netflix
- substance: 4
- lessons: 27, 31
## Gist
Evaluation is hard mainly because of noise: an agent that varies, a small task set, and for subjective work a grader that also varies. The fix is a loop of three parts. Experts and humans define and calibrate quality first. Automatic judges, checked against human data, then scale the experiments. A/B tests and monitoring in production close the loop and feed new failures back.
## Ideas the course can use
- Tasks lie on a line of verifiability: math is checkable by a function, creative writing is not. When the grader is a model, you add a second source of noise to an eval that was already noisy. (→ 27)
- Human review is the "North Star". Experts write quality guidelines: a few criteria, a way to rate each, worked examples. (→ 27)
- Calibrate the humans: several people rate the same items, compare agreement, rewrite the guideline where they disagree. Repeat until agreement is high. (→ 27)
- Judge versus rubric: a judge gets general quality guidelines; a rubric is a task-specific checklist, each item checked on its own, which makes a subjective task more objective. (→ 27)
- Check the judge against "golden" human data. A fair target for judge-human agreement is the agreement humans reach with each other. (→ 31)
- Report results with error bars; size the eval with a power analysis; repeat runs to cut variance. A better score is only better if it beats the noise. (→ 31)
- Production is part of evaluation: thumbs, session length, abandonment; A/B test as a soft rollout; failures found there go back into every other step. (→ 31)
- NEW: "Scale the judge, keep the human" as a loop: humans define, judge scales, humans re-check the best, production checks all. (→ NEW: calibrating a judge)
## Evidence and numbers
- "some of these recent benchmarks will cost like 50, 100,000 dollars to run" [00:01:50] (fact candidate: eval cost forces small task sets)
- Netflix showed an LLM judge's outputs "causally correlated with key streaming metrics like abandonment" [00:10:26] (fact candidate: judges can be validated against business outcomes)
## Against the course
- none found. It nuances any lesson that treats a judge as a plain pass/fail step: the judge itself needs a check and adds noise.
## Usable material
- Prediction: "Two raters disagree on 4 of 10 items. What do you change first: the raters, the guideline, or the judge?" (answer: the guideline).
- Non-code example: rubric for adapting a book to a film (checklist of specific items) works for reports or campaigns too.
- Explanation prompt: why a judge that agrees with humans as much as humans agree with each other is good enough.
