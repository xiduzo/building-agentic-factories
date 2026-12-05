# The 3 Pillars of Autonomy – Michele Catasta, Replit
- id: MLhAA9yguwM · url: https://www.youtube.com/watch?v=MLhAA9yguwM · date: not in metadata · minutes: 25
- speaker / org: Michele Catasta, Replit
- substance: 4
- lessons: 33, 34 (also 17, 26, 37, 41)
## Gist
Replit builds a coding agent for people who are not technical. The speaker argues autonomy is not "runs for hours": it is the longest stretch in which the user never has to make a technical decision. Three pillars carry it: model strength, verification at every step, and context management. Testing by an agent, sub-agents that start with a clean window, and later parallel work are the practical moves.
## Ideas the course can use
- Two kinds of autonomy: supervised (you still need a licence and sit at the wheel) versus unsupervised (no steering wheel). Who the user is decides which one you must build. (→ lesson 33, 36)
- Do not treat run length as a vanity metric. Maximise the stretch of work with no human technical decision; a narrow task can be both autonomous and fast. (→ lesson 33, 47)
- "Painted doors": a button with no handler, mock data that looks real. Found because agents do not test; without testing, parts that look finished are not. (→ lesson 26, 28)
- Autonomous testing breaks the feedback bottleneck, stops small errors compounding, and counters the model's laziness in saying "done". (→ lesson 7, 26)
- Verification ladder: static analysis, running code, unit tests (functional only), API tests (endpoints only), browser-driven tests. Screen-click computer use is a last resort: slow and costly. (→ lesson 26)
- Tests written as scripts become a regression suite on later runs. (→ lesson 26, 51)
- Offload state: docs in the codebase, plan and task list in files, memory in files the agent pulls back when relevant. Most tasks fit in 200,000 tokens. (→ lesson 16, 33)
- A sub-agent starts blank, gets the least context, returns only the result; testing moved into a sub-agent because browser observations confused the main loop. (→ lesson 17)
- Parallel agents trade compute for time: shared context is paid for in every window, and results need merging. Non-technical users cannot resolve merge conflicts, so the main loop should split the task. (→ lesson 37, 41, 38)
## Evidence and numbers
- "More than 30% of the individual features happen to be broken" the first time, so nearly every app had at least one [00:09:00] (fact candidate: one company's internal evaluation; vendor).
- Browser-script testing "roughly an order of magnitude cheaper and faster than computer use" [00:14:46] (vendor claim).
- Memories per compression rose "from roughly 35 to 45-50" after sub-agent orchestration [00:17:18] (vendor, from production plot).
- "Most of the tasks ... within the 200,000 tokens" [00:14:46].
## Against the course
- Lesson 37/41 present parallelism as a normal good; the speaker says for users who cannot judge merges, user-driven parallel agents do not fit, and the extra cost is real. Lesson 33 "long task" framing: the talk argues run length is a poor metric.
## Usable material
- Diagnosis: web app looks finished; a "Save" button does nothing and a chart shows invented numbers. First wrong place: the step where the agent reported done with no test of that part.
- Non-code: a campaign report where the numbers on page 3 are placeholders; who checks.
- Lever: share of features tested per step vs share of broken features at the end.
- Prediction: with testing in the main loop vs in a sub-agent, which confuses the loop?
