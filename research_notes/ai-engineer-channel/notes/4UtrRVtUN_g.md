# How to Build an AI Code Review Agent - Daksh Gupta, Greptile
- id: 4UtrRVtUN_g · url: https://www.youtube.com/watch?v=4UtrRVtUN_g · date: unknown (not in meta) · minutes: 18
- speaker / org: Daksh Gupta, co-founder, Greptile
- substance: 4
- lessons: 30 (also 31, 51, 12)
## Gist
He walks through what goes wrong when you build a simple review agent (sandbox plus webhook plus a prompt) and the fixes in order: sharper prompt, a data set of past faulty changes, review with a different model than the one that wrote the code, code-base context, running the code, and cheaper models for easy sub-tasks. He admits vendor interest.
## Ideas the course can use
- Failure list of the naive reviewer: misses bugs, misses context, costs a lot per change, nitpicks, finds new faults on every rerun. (→ lesson 30, → NEW diagnosis set)
- Nitpicks do double harm: humans ignore the reviewer ("cries wolf"), and a coding agent addresses every comment and makes code defensive. A review loop into a coding agent needs a filter. (→ lesson 30, 48)
- A reviewer can show a fault is present, not that none exists; small prompt changes shift the comment count, so you cannot know the cost of a miss. (→ lesson 30, 31)
- Rare severe faults need a data set of past incidents to test the reviewer; the kinds of faults change over time. (→ lesson 31, 51)
- Model inversion: models make different kinds of mistakes, so review with a different model than the one that wrote it. (→ lesson 30, 12)
- A reviewer that runs the app can see what reading cannot (a button hidden on a phone). (→ lesson 30, 26)
- Code can be correct and still wrong when the instruction was thin (a one-line chat message). Give the reviewer tickets and docs. (→ lesson 25, 30)
- Match model size to sub-task; check each swap against the data set. (→ lesson 12, 51)
## Evidence and numbers
- "between $3 and up to $25 per pull request" for do-it-yourself review agents [00:04:45] (fact candidate: cost of review).
- "only about one out of every thousand pull requests has a generally catastrophic bug" [00:07:46] (company data, vendor claim).
- "10% higher catch rate if you flip models" [00:09:56] (vendor claim); one family "three times more likely" to produce off-by-one errors, the other more auth bypasses [00:08:50] (second-hand, vendor).
- "About 1% of all pull requests on GitHub go through us" [00:00:01] (vendor claim, do not cite).
- Agent fingerprints identify the generating model about 80% of the time [00:09:56].
## Against the course
- Lesson 30 (fresh eyes): supports and adds "a different model" as a way to get fresh eyes; check that the lesson does not say the same model is enough.
## Usable material
- Prediction: the reviewer's comments are fed back to the coding agent unfiltered; what happens to the code?
- Lever: reviewer strictness (more comments vs fewer) against faults caught and noise.
- Non-code: a compliance reviewer on a report who flags every wording choice.
