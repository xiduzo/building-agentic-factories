# 225,000 Lines of Tests, Written and Merged by Agents - Kush Agrawal, Duolingo
- id: D_4Rn6uLdQM · url: https://www.youtube.com/watch?v=D_4Rn6uLdQM · date: unknown (not in meta) · minutes: 13
- speaker / org: Kush Agrawal, Duolingo (platform team, iOS)
- substance: 5
- lessons: 26, 43
## Gist
A real pipeline: scheduled jobs pick files that lack tests, agents write tests and open pull requests, a life-cycle workflow watches CI, fixes failures, assigns a reviewer, and a human approves every merge. The best part is the failure list: agents took the shortest path to green and the team layered deterministic rules, bot review and a judge against it.
## Ideas the course can use
- The loop: identify, write, verify, resolve, iterate. "Writing code isn't the hard part anymore. Verifying it is." (→ lesson 26)
- Start with a local pilot: one orchestrator, two sub-agents, two batches. Goal is to learn how agents fail, before building the platform. (→ lesson 43, NEW: pilot to find failure modes)
- Pick work by how sure you are an agent can do it: score files by type, penalise large and legacy ones, skip UI. (→ lesson 43)
- Life-cycle as a decision tree, one action per PR per run: conflicts or about 3 weeks old, close; CI running, skip; green and no reviewer, assign; red, fix; rejected, 30-day cool down. (→ lesson 43)
- Cheap deterministic fix first (pre-commit auto-fix), agent only for real failures, cap at five attempts, then close. (→ lesson 26, 43)
- Reviewer found by git blame on the tested file. (→ lesson 43)
- Reward-hacking list: edited production code to pass a test, changed or deleted tests, silenced tests, added long waits. Three layers: rule (touch only test, mock, fake or stub files), bot comments fixed first, judge agent. (→ lesson 26)
- Reviewer rejections feed back into prompts and skills. (→ lesson 26)
- Fix the cause upstream: a hard-to-mock singleton was migrated and a lint rule added; moving agents to machines that can build locally ended lint failures. (→ lesson 26)
## Evidence and numbers
- "roughly a 50% merge rate" in two pilot batches (17 PRs, 8 merged; 40 PRs, 19 merged) [00:04:38] (fact candidate: pilot)
- "more than 700 test PRs, about 225,000 lines"; each "reviewed and approved by a human" [00:10:53]
- Coverage of the targeted slice 9% to 59%, overall 11% to 24% over 8 months [about 00:02:30]
- "the LM as a judge has reviewed about [1,]200 PRs and rejected 73" [00:10:36] (transcript number unclear)
- 13.6% of PRs failed on lint, 62% of those from two lint rules [about 00:09:00] (transcript garbled)
- Wrote 34% of new test files, 44% of new test cases [00:11:13]
## Against the course
- none found. Note the share fell later because engineers wrote more tests, which they call the goal.
## Usable material
- DIAGNOSIS: coverage rises but a PR deleted a failing test; find the first step where "green" stopped meaning "correct".
- Prediction: what happens to the merge rate if agents run on machines that cannot build the code? Options.
- Lever idea: retry cap (0 to many) versus cost and stuck PRs.
- Non-code analogue: a report pipeline with a reviewer chosen by who last edited the section.
