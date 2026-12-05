# Context Is the New Code — Patrick Debois, Tessl
- id: bSG9wUYaHWU · url: https://www.youtube.com/watch?v=bSG9wUYaHWU · date: n/a (not in meta) · minutes: 27
- speaker / org: Patrick Debois, Tessl (context registry vendor; known for early DevOps work)
- substance: 4
- lessons: 12, 13, 14, 25, 31
## Gist
If prompts, rules and skills now drive the work, they need the life cycle code has. He draws a loop: generate context, test it, distribute it, observe whether it works, adapt and generate again. The most reusable parts are how to test context when results vary, and how to turn agent failures and review comments into context fixes.
## Ideas the course can use
- Context development life cycle: generate, test, distribute, observe, adapt. The parallel to the software cycle, with DevOps as the model. (→ lesson 12, → lesson 14)
- Code turns back into context: helper code that had to cover many package managers became a skill that tells the agent to find out the ecosystem first and then work it through with the user. A skill covers cases no code could. (→ lesson 13, → lesson 14)
- "You change two lines in your instruction file. Do you know the impact?" Test it: a company rule (all endpoints start with a given prefix) is something no model knows, so a test checks whether the generated work follows it. (→ lesson 12, → lesson 31)
- Test levels for context, like for code: a linter for format (a skill needs a description of limited length), a "Grammarly" check of whether the agent understands the text, a judge model against criteria, a judge with tools that runs the thing in a sandbox. (→ lesson 31, → lesson 13)
- Evals vary between runs: run each five times and count successes; give the important tests an error budget. (→ lesson 31, → lesson 30)
- Distribute context as packages with a registry, versions and dependency conflicts; scan them for secrets and injection; keep a bill of materials for who or what built a skill. (→ lesson 13, → lesson 20)
- Context filter: a sandbox does not stop a downloaded instruction file from loading. Filter like a web application firewall. (→ lesson 20, → lesson 22)
- Observe: agent logs show what context was missing; a review comment on a pull request is feedback on the context that made it; fix the context, not only the pull request. Failures in production become test cases. (→ lesson 16, → lesson 48, → lesson 31)
- Team flywheel: one person adds missing context, the whole team gains. (→ lesson 12)
## Evidence and numbers
- "99.9 ... of the skills is crap" [00:15:07] (opinion, exaggeration; no data)
- Runs vary, so "run it five times, how many times does it succeed" [00:13:06] (method advice)
- Warns that testing context takes real effort: "all the prompts of the evals" [00:25:30]
## Against the course
- Lesson 13 treats skills as know-how that loads when needed; he adds that skills are packages with dependency conflicts and supply-chain risk. Lesson 12 can add testing as the answer to "advice that nobody checks".
## Usable material
- Diagnosis: two lines changed in an instruction file; later work breaks a team rule. Find the step with no test.
- Prediction: the same eval runs five times and passes three. Is the context good?
- Lever: error budget per test (strict for security, loose for style).
- Explanation prompt: why does a pull request comment belong to the context, not only to the code?
