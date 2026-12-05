# If Your AI Scores 100%, Your Eval Is Wrong - Ramakrishnan Lokanathan, eslams.com
- id: 7WUzHIF32vA · url: https://www.youtube.com/watch?v=7WUzHIF32vA · date: unknown · minutes: 19
- speaker / org: Ramakrishnan Lokanathan, AI safety researcher (Lawrence Berkeley Lab), founder of eslams.com
- substance: 3
- lessons: 27, 51
## Gist
An eval is an exam: it answers one bounded question about whether the product keeps its promise. Define the most ambitious success first, test every step of the workflow, not only the end result, and use several kinds of check. When a score is high, make the test harder and turn real failures into new tests. Part of the talk promotes his game-playing eval project.
## Ideas the course can use
- An eval is "a bounded question", one signal, like a college entrance exam; never index on one score. (→ 27)
- Start from the job: what must happen, what must never happen, when should it stop. Aim at "the job you need and not the score you can get". (→ 27)
- A perfect score means the eval is too easy; raise the bar when scores reach 85-90. (→ 27)
- Test each step with a test made for what that step does (a tool-calling step gets a tool-calling test). Checking only start and end hides wrong work in between. (→ 27)
- Holistic set: automated checks in CI at every deploy, human review (do not let the agent review its own eval), adversarial tests. (→ 51)
- Regression set: keep known tasks and past failures. A better new model can lose something the old one did well. (→ 51)
- Real failures become tests: observe, reproduce, find the failing part, add to the suite. (→ 51)
## Evidence and numbers
- Image edit request "only change the background": output changed the background but added two handles to the object [00:06:50] (example of end-only checking missing a side effect)
- Google Assistant to Gemini: reminders stopped working, the model said it "cannot set up reminders" [00:12:22] (single user anecdote of regression from a missing regression test)
- "95% of organizations are not able to get any returns" (cites an MIT report) [00:05:09] (weak, second-hand; do not use as a fact without the source)
## Against the course
- none found. His claim that evals will not matter in ten years is opinion, not evidence.
## Usable material
- DIAGNOSIS step candidate: an image-edit factory where the final check says "background changed"; the learner finds the step where the extra object appeared.
- DIAGNOSIS candidate: assistant upgrade drops a duty (reminders) because no regression case existed.
- Prediction: score is 100 of 100; what does it mean? (eval too easy).
- Pitch: the games platform has little general content.
