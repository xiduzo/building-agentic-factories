# Teaching AI to Find Real Vulnerabilities — Prof. David Brumley, Bugcrowd
- id: ZFxh7sqbUZo · url: https://www.youtube.com/watch?v=ZFxh7sqbUZo · date: unknown (not in meta) · minutes: 27
- speaker / org: David Brumley, Carnegie Mellon and Bugcrowd (chief AI and science officer)
- substance: 4
- lessons: 26, 27, 28, 50, 51
## Gist
Security skill is taught as a ladder of tasks, and the same ladder fits training and testing models. The hard part is the grader: "find the bug" with one known bug lets the model reward-hack the easiest one. His fix is an "audit" task (find all, with proof) scored by a deterministic grader, with precision and recall. Counting crashes as "hacking" hides the real gap between models.
## Ideas the course can use
- A deterministic grader beats a model-as-judge when the judge is the thing being trained; "the LLMs will always say they were successful". (→ lesson 26, 30)
- Ask for proof, not a claim: a witness input that the grader replays. Asking only "find it" cannot tell a guess from a find. (→ lesson 26)
- Reward-hack by the easy path: with several true bugs and a grader that checks only "crash", the agent repeats the cheapest one. (→ lesson 28)
- Telling the agent where the bug is (a backtrace) removes the reasoning you wanted to test. (→ lesson 25, 51)
- Do not define the task by one known answer; let the real thing define it, and score precision (anti-spam) with recall (coverage) together. (→ lesson 27)
- A ladder of graded levels (trigger, in-sandbox control, out-of-sandbox, full control) gives signal on a hard target where a pass/fail gives none. (→ lesson 51)
- A weak definition of success ("crash") makes weak and strong models look alike. (→ lesson 51)
- Read transcripts to check for memorization and reward hacking. (→ lesson 31)
- NEW: open science versus capability: a benchmark whose best run is a weapon. Withheld transcripts.
## Evidence and numbers
- Two top models triggered the bug 39 of 41 times (95%); lower models about 50% [00:21:38] (fact candidate: crash-level scores do not separate models)
- Full control: one model 30 of 41 (73%), another 68%, two others 0% [00:22:15] (fact candidate: capability gap hidden by the weak metric)
- DARPA contest: "50% of the hand curated challenges had unknown vulnerabilities" [00:12:51]; 18 unintended bugs in a later one [00:13:26] (fact candidate: curated one-bug tasks leak)
- A reward of $375,000 and a car for one exploit [00:02:49]
## Against the course
- Lesson 30 and 27 lean on a fresh-eyes reviewer; here a model judge is called flawed for this task. This nuances 30: use a fixed program check where one exists.
## Usable material
- Diagnosis: an eval says "find the bug"; model score is high; find the step where the grader only checks "crash" and the easy bug repeats.
- Prediction: with two bugs hidden and a "find the bug" prompt, which one does the agent report?
- Non-code analogue: audit of a contract set, "find all clauses that break policy", scored by precision and recall against known and newly proven ones.
- Lever: weigh precision against recall in the score; show spam rising when recall alone counts.
