# Prompt Engineering is Dead — Nir Gazit, Traceloop
- id: jvKf6zXrNO4 · url: https://www.youtube.com/watch?v=jvKf6zXrNO4 · date: n/a (not in meta) · minutes: 14
- speaker / org: Nir Gazit, Traceloop (observability vendor)
- substance: 3
- lessons: 4, 12, 31
## Gist
Hand-tuning a prompt is guessing. He builds a question set with the facts each answer must contain, a judge that checks each fact, and a research agent that rewrites the prompt from the judge's reasons until the score rises. On a simple documentation chatbot the score went from about 0.4 to 0.9 with no hand-written prompt work. The lesson is the evaluator, not the optimizer.
## Ideas the course can use
- Write the evaluator first: question set, expected facts per answer, a judge that returns pass or fail with a reason per fact, and one total score. Then any change to the prompt can be tried against the score. (→ lesson 31, → lesson 12)
- Where to measure: one step alone (did retrieval fetch the right data), the whole run (question to answer), or the inside (context, question and answer together). Like unit tests against end-to-end tests. (→ lesson 31, → lesson 30)
- Two kinds of judge: against a known right answer (ground truth) or without one, from question and context only. (→ lesson 31)
- Failure reasons are the signal: the optimizer reads why facts failed, not only the score. (→ lesson 31, → lesson 14)
- Overfitting: with 20 examples the new prompt may fit those 20 only. Split train and test; do not show the optimizer the test set. (→ lesson 31, → NEW: a test set you do not tune on)
- He admits he did a lot of prompt engineering for the optimizer agent: the hand work moved up one level. (→ lesson 12)
## Evidence and numbers
- "the initial score was 0.4 ... I stopped at 0.9" after two iterations [about 00:08:30] (one demo, one judge model, no held-out set; not evidence for a lesson)
- "20 examples ... three facts each ... 60 total facts" [about 00:05:30] (design of the demo)
## Against the course
- Lesson 4 on dials may say prompt wording matters; he says wording is not the lever, the evaluator is. A softer claim holds: wording changes only count if a score shows it.
- The title overstates. He says the engineering moved to the evaluator and the optimizer.
## Usable material
- Diagnosis: the score rose from 0.4 to 0.9 on 20 questions, then falls on new questions. Find the step where the test set leaked.
- Prediction: if the optimizer sees the test questions, what happens to the score on new ones?
- Non-code: a report writer judged by a checklist of required facts per question.
