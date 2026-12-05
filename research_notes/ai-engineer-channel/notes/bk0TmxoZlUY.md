# Evals 101
- id: bk0TmxoZlUY · url: https://www.youtube.com/watch?v=bk0TmxoZlUY · date: n/a · minutes: about 49 (workshop)
- speaker / org: Doug Guthrie, Braintrust (eval platform vendor)
- substance: 2
- lessons: 51, 26
## Gist
A beginner workshop on what an eval is, taught through the vendor's tool. An eval needs three things: a task (prompt or whole agent flow, anything with an input and an output), a dataset (inputs, optionally expected outputs), and at least one score. Run offline in development, then keep scoring a sample of live traffic and feed bad cases back into the dataset. Mostly tool demo.
## Ideas the course can use
- Three ingredients: task, dataset, score. (→ lesson 51)
- Offline and online together make a flywheel: log live traffic, filter, add bad cases to the dataset, improve offline, ship, repeat. (→ lesson 51, 44)
- Score kinds: string closeness to an expected answer, rule-based code scores, and a model as judge with criteria you write. (→ lesson 51)
- "No longer qualitative": a saved experiment replaces "this output looks better" with a comparison on the same dataset. (→ lesson 51)
- Keep the score prompt narrow: relevant input and output only, do not stuff it with context. (→ lesson 51)
- Score single steps, not only the whole: for a chat that first rephrases the question, a poor rephrase makes everything after it fall; score that step. (→ lesson 30, 51)
- Human review of filtered logs (for example thumbs down); give reviewers a rubric so scoring is the same across people. (→ lesson 51, 53)
- Non-engineers (product people, even doctors) can try prompts in a shared workspace. (→ lesson 53)
- Judge scores are relative: they compare versions on the same test set better than they give an absolute good or bad (a question from the audience; the speaker answers with the offline baseline idea). (→ lesson 51)
## Evidence and numbers
- None of substance. Customer list and product claims only.
## Against the course
- none found.
## Usable material
- Recall: the three ingredients of an eval.
- Prediction: a bad rephrase step early in a chain; where does the first score drop?
- Non-code: a policy assistant for a public office: experts enter thousands of questions as the dataset (an audience member says this).
