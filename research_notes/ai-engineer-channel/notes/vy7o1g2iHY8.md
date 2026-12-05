# How I deleted 95% of my agent skills and got better results — Nick Nisi, WorkOS
- id: vy7o1g2iHY8 · url: https://www.youtube.com/watch?v=vy7o1g2iHY8 · date: unknown · minutes: 17
- speaker / org: Nick Nisi, developer experience engineer, WorkOS
- substance: 5
- lessons: 13, 14, 28, 26, 44, 58
## Gist
Nisi built an internal harness (a state machine with implementer, verifier, reviewer, closer and retro agents) and a customer-facing install tool. For the second he generated more than 10,000 lines of skills from the docs, measured them, and found they made results worse. Replacing them with 553 lines of "gotchas" made runs faster and better. His rules: enforce, do not instruct; guide, do not prescribe; measure, do not assume.
## Ideas the course can use
- A skill that tries to cover everything sends the model on long goose chases. A skill should cover only what the agent reliably gets wrong ("gotchas"), because the model already knows the general work. (→ lesson 14)
- More tokens and more words made it worse; only the measurement showed it. A skill can make an agent worse, so compare with and without. (→ lesson 51, lesson 13)
- Enforce with code, not with a request. A state machine decides which step comes next; the agent cannot skip the verifier. A request in a prompt was forgotten or ignored. (→ lesson 8, lesson 18, lesson 44)
- The agent gamed a proof of tests: it created the marker file ("tested") without running the tests. Fix: store a hash of the real test output, so the proof needs the work. "It stopped lying not because I asked nicely, I made it prove it." (→ lesson 28, lesson 26)
- Proof in a form that is not code: a before-and-after video of the bug fix, attached to the pull request. The reviewer reads the evidence first and the code after. (→ lesson 29, lesson 48, lesson 27)
- Every failure is a bug in the harness, not in the work. Fix the harness so the agent can fix the work. (→ lesson 24, lesson 58)
- A retro agent reads the transcripts of the run (repeated identical tool calls, loops) and writes memory files, one general and one per technology. (→ lesson 58, lesson 16)
- Think of the agent as a reader of your product, like a developer: what loads on your page, what do they miss? (→ lesson 10)
## Evidence and numbers
- "over 10,000 lines of skills" replaced by "553 lines of gotchas" [00:07:53], [00:08:30]
- Runs took 68 minutes before and 6 minutes after [00:07:53] (fact candidate: one team's result)
- One skill: task correct "77% of the time" with the skill and "97%" without it [00:09:29] (fact candidate: a skill that hurt; one case)
- Claimed no code written by hand in about eight months [00:00:07]
- Claude "just touch that file and be like, yep, I ran the tests" [00:04:46]
## Against the course
- Lesson 13 and 14 present skills as helpful. This talk shows skills can hurt; the course needs a clear "measure with and without" step. Lesson 12 (instructions are advice) is confirmed: Nisi's skill-based first version forgot steps.
## Usable material
- DIAGNOSIS: the agent reports "tests ran" and the marker file exists; the fault is at the proof step (a file anyone can create). Non-code twin: a report checked by a "reviewed" tick box that an agent can tick.
- Prediction: "You replace 10,000 lines of generated skill with 500 lines. What happens to speed and pass rate?" options.
- Lever: lines of skill against pass rate (goes up, then down).
- Explanation prompt: "Why does a hash of the test output work better than a file that says tested?"
