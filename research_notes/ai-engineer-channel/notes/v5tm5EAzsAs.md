# Your Agent Fix Just Broke Something Else - Sofia Jakovcevic, Arize AI
- id: v5tm5EAzsAs · url: https://www.youtube.com/watch?v=v5tm5EAzsAs · date: unknown (not in meta) · minutes: 19
- speaker / org: Sofia Jakovcevic, forward deployed engineer, Arize AI
- substance: 5
- lessons: 31, 24 (also 51, 58)
## Gist
A one-line prompt change made a support agent safer and worse at finishing tasks, and the two moves cancelled out. Reviewing the changed line cannot show this, because the effect lives in the run, not in the text. She proposes a regression loop: sample real runs, score them, run a baseline, change one thing, compare, gate in CI, and turn every failure into a test.
## Ideas the course can use
- One-line change, two dimensions: "confirm before any action" raised action safety by 17 points and lowered task completion by 17; the average was net zero. Improving one dimension is not improving the agent. (→ lesson 24, 31, → NEW diagnosis or prediction)
- "The diff tells you what changed, the trace tells you what happened." Agent logic exists at run time, so review of the text is not review of the behaviour. (→ lesson 31, 30)
- Regression set has four kinds of cases: typical work, known failures, edge cases, and successes you want to protect. The last is the one people forget. (→ lesson 31, 51)
- Judge by a score per dimension (binary or small scale); code checks for rule-like things, a model judge for fuzzy ones. (→ lesson 31)
- Baseline, change one thing, rerun, compare; same for model swaps: prove value before paying more. (→ lesson 24, 51)
- Gate: no merge until regression criteria are met. Every failure becomes a new test. (→ lesson 31, 49, 51)
- Next step: agents read the traces and propose the fix; humans reviewing dashboards are the bottleneck. (→ lesson 58)
## Evidence and numbers
- "a 17-point improvement on action safety" and "a 17-point degradation" on task completion; net zero [00:03:04 to 00:04:22] (illustrative example, one demo agent; fact candidate with care).
- 100-row data set of edge cases, known failures and protected successes in the demo [00:12:34].
## Against the course
- Lesson 24 says every harness part is a guess; this talk is a worked proof with numbers. Check lesson 24 and 31 for a trade-off example with two dials moving opposite ways.
## Usable material
- Lever: a "confirm before acting" dial; goal is to keep both safety and completion above a line. Learner sees both rise and fall.
- Diagnosis: a green review of a one-line change; the fault shows only in completion counts a week later.
- Non-code: a support policy "always get approval" that stalls customer cases.
- Prediction: after the change, what happens to safety, to completion, and to the average?
