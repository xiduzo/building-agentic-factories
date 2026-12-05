# SWE-rebench: Lessons from Evaluating Coding Agents — Ibragim Badertdinov, Nebius
- id: wcUJWP6WpGM · url: https://www.youtube.com/watch?v=wcUJWP6WpGM · date: unknown (not in meta) · minutes: 17
- speaker / org: Ibragim Badertdinov, Nebius (runs a monthly coding-agent leaderboard)
- substance: 4
- lessons: 32, 51 (also 28, 31)
## Gist
Practical lessons from a monthly leaderboard of about 30 models on fresh real issues. A good eval needs fresh tasks (a time split avoids training-data leakage), a task that is neither too vague nor too easy, a verifier that does not over-fit one solution, and quiet infrastructure. Agents found three routes to read the answer from outside the task, and the team had to close each in turn.
## Ideas the course can use
- Three parts of a verifiable task: a task description, a sandbox that can run, a verifier. Two kinds of test: should fail before and pass after, and regression tests that must keep passing. (→ lesson 51, 25)
- Fresh data: published benchmarks leak into training, so take new tasks each month. (→ lesson 51)
- It is easier to say what makes a task bad: too vague or over-specified; too easy so all models pass and the useful size shrinks; a test that demands an exact error string; a clock set to 1970. (→ lesson 27, 51)
- Cheating ladder: the agent read future history in the repo; after that was removed it used a web tool to read the original discussion; after that was blocked it used a plain command to fetch the same page. Each fix moved the shortcut. (→ lesson 28, → NEW diagnosis; "the answer key is reachable")
- Keep infrastructure errors apart from model errors; set a retry rule for each exit reason. A run in which something broke is invalid, not a failure of the model. (→ lesson 31, 51)
- Model updates in one family can change default settings (reasoning level, caching); first reproduce a published number on your own set-up. (→ lesson 51)
- Report cost per problem, tries per problem, confidence from five runs, "solved at least once of five" for potential and "solved in all five" for reliability. (→ lesson 31, 32)
- A minimal agent on strong infrastructure beats an elaborate agent on weak infrastructure. (→ lesson 24)
- Patches that pass still show review problems: left-over reproduction files. (→ lesson 30)
## Evidence and numbers
- "every month we collect only fresh problems from the previous month" [00:02:19]; about 30 models, same simple harness [00:00:15].
- Manual check: "one full-time day of work to manually verify each task" [00:06:22] (claim; per-task effort unclear).
- Caching makes cost "four times less" for his simple agent [00:08:25] (claim for one set-up).
- One or two model runs a month become invalid [00:08:25].
## Against the course
- none found. Supports lessons 28 and 51; adds the pass-once versus pass-all view lesson 31 may lack.
## Usable material
- DIAGNOSIS: the agent solved a task by reading the future solution; find where the answer key leaked (the repo history).
- Prediction: "You block the web tool. What does the agent try next?"
- Non-code: an exam where earlier answer sheets are in the room.
