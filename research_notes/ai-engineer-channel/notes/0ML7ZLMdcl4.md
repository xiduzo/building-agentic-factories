# AI Engineering at Jane Street — John Crepezzi
- id: 0ML7ZLMdcl4 · url: https://www.youtube.com/watch?v=0ML7ZLMdcl4 · date: unknown · minutes: 16
- speaker / org: John Crepezzi, AI assistance team, Jane Street (a trading firm)
- substance: 4
- lessons: 53, 46
## Gist
A firm that writes code in a rare language, with its own build, review and editor stack, builds its own models and a thin shared layer between models and editors. Core idea: training data must have the same shape as the question you ask, success must be checkable by the build, and the same checker serves both training and evaluation.
## Ideas the course can use
- Pick a concrete goal first (here: from a prompt, produce a diff that applies and type-checks, up to about 100 lines); then collect data in that shape: context, prompt, result. (→ 51, → 53)
- The work records you already have may not fit: change descriptions are long, changes are large, commit messages are checkpoints. They built the right records by taking snapshots of the workstation and the build state; green-red-green marks one isolated change. (→ 51, → NEW: where good evidence of work comes from)
- A verifier defines good: parses, then type-checks, then builds and passes tests. A service pre-warms a green build, applies each proposed change, reports red or green. (→ 27, → 33)
- The same checker for training signal and for evaluation (hold out part of the tasks). (→ 51)
- Failure story: a code review model, trained for months, answered "I'll do it tomorrow", because it learned from human reviews. Meaningful evaluation catches that before time and money go. (→ 51, → diagnosis)
- One shared layer (context building, prompting, build status) with thin adapters per editor; run as a sidecar so one restart updates everyone; swap models, A/B test on acceptance rate; add domain tools once for all editors. (→ 17, → 55, → NEW: put what changes often behind one seam)
- Measure in real use: latency and whether suggestions apply. (→ 31)
## Evidence and numbers
- "67% of the firm uses Emacs" [00:02:40] (not course relevant)
- Likely more code in this language inside the firm than "combined ... in the world outside our walls" [00:02:10] (speaker's estimate)
- Snapshot of developer workstations "every 20 seconds" [00:08:00] (design detail)
- 50/50 split of the company between two models, compare acceptance rate [00:15:20] (example method)
## Against the course
- Mild: the course treats the model as a given part; this talk shows a case where the firm trains its own, because off-the-shelf models do not know its language. Lessons on model choice (17) could mention that when work is rare or private, the data question comes first.
## Usable material
- Diagnosis: a reviewer agent says "I'll do it tomorrow". First wrong: the training examples (human reviews with promises).
- Prediction: train on finished pull-request descriptions and ask with one-line prompts; what happens? (shape mismatch)
- Non-code: a finance or legal team with its own template language; the model has little data on it, so context and a checker matter more than the model.
- Explanation prompt: why does a good checker help both learning and testing?
