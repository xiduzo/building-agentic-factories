# From Zero to Leaderboard: Agent Evaluation — Wolfram Ravenwolf, Weights & Biases
- id: YIxzNZDDy1A · url: https://www.youtube.com/watch?v=YIxzNZDDy1A · date: 2026-11 (approx; workshop) · minutes: 53
- speaker / org: Wolfram Ravenwolf, AI evangelist, Weights & Biases (cloud company), builder of an open-source agent leaderboard
- substance: 4
- lessons: 27, 51, 24, 47
## Gist
One score is not enough: performance is a distribution. A hands-on workshop on building an agent leaderboard, whose main point is that you do not benchmark a model but a whole configuration (data set, runner, sandbox, agent version, model endpoint, settings), and that every one of those can silently change the score. He reports average, best, worst, "solved at least once" and "solved every time", plus cost. The bar is a claim; the trace is evidence.
## Ideas the course can use
- Six swappable layers: benchmark (data set), runner, sandbox, agent harness, model and service, settings. Change any one and "it is a new benchmark". (→ 24, → 51)
- A single run is "benchmark lottery"; run several (he does five). Report the average, the best and worst run, the ceiling (solved at least once), and the solid base (solved in every run). A high ceiling with a low base is luck; a high base is dependable. Two models with the same average can differ by 6 points in solid base. (→ 31, → 51, → 32)
- Cost belongs in the score: a cheap fast model used 1.65 billion tokens against 136 million for another and cost more ($620 against $497). (→ 47, → 4)
- Raising thinking effort can lower the score: one model family with max thinking spent minutes thinking about a missing command instead of trying and fixing; models that try, fail and retry got more turns done. Another very capable model "knew better" and ignored the task's instructions, then failed the checker. (→ 4, → 24)
- Environment errors masquerade as model failure: sandbox out of memory; no retry after an infrastructure crash gives a bad score for a model that did nothing wrong; retry only errors the model did not cause. Check for repeated characters or leaked template tokens: signs of a serving bug, especially for new models; a week later the same model scored better after the serving engine was fixed. (→ 22, → 31)
- Provider routing: a router may send half your tasks to one provider and half to another; pin one. Context size also differs by provider. (→ 51)
- The system prompt changes what you measure: a task where the agent tried to ask a user who did not exist; telling it "you cannot ask the user" changes the benchmark. Web access let an agent look up a published answer. Decide what you want to measure. (→ 27, → 28)
- Retire nothing mid-comparison: pin the version of benchmark and runner; do not upgrade between runs, or keep a fork. (→ 51)
- Refusals count: one top model refused 13 tasks and cost the most to test. (→ 31)
## Evidence and numbers
- "430 runs" so far; "almost 40K" dollars published-price cost [00:33:19] (vendor, dated; do not use)
- 89 tasks in the benchmark [00:11:55]; version 2.1 "fixes only 28 of the 89" [00:11:55]
- "136 million tokens... compared to 1.65 billion", "$620 compared to $497" [00:41:39] (product names in the source; fact candidates only with model names removed)
- Best-to-worst range of one configuration "from 79% to 60%" [00:39:23] (one example)
- "performance is a distribution, not a point" [00:04:05]
## Against the course
- Lesson 4 or 24 could say "more thinking is better"; this shows a case where it was worse. Check wording.
- Lesson 51 on counting: pairs well; the "solid base" idea is a good name for the reliability reading.
## Usable material
- DIAGNOSIS (first-hand): a model scores badly because the sandbox ran out of resources or had no retry, so the score blames the model. First wrong part: environment, not agent.
- DIAGNOSIS: scores jump a week later with no change on your side; the serving engine of the provider improved.
- DIAGNOSIS: agent on the benchmark asks a user and waits; none exists.
- Prediction: "Max thinking effort, same model, same tasks: score up, same or down?" and "Two agents average 73% and 74%. Which do you pick?"
- Non-code: none (all terminal tasks).
