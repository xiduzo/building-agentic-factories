# Your Team's Agents Are All Shipping to the Same Code at Once - Patrick Debois, Tessl
- id: fTUinMqA1XQ · url: https://www.youtube.com/watch?v=fTUinMqA1XQ · date: not in metadata · minutes: 22
- speaker / org: Patrick Debois, Tessl (vendor; the transcript spells the company "Tesla")
- substance: 4
- lessons: 37, 40 (also 38, 41, 29, 36, 53, 54)
## Gist
When many people and many agents deliver to one code base, "concurrency becomes the routine, not the exception": pull requests rise by about a factor ten, each merge forces others to rebase and re-run tests, and the review queue fills. The speaker moves from "continuous delivery" to "concurrent delivery": split the work before coding, claim tasks, give each agent its own world, merge by intent, and route only exceptions to people. The second half is about a shared board where people from sales, marketing and support work with the same agent. A practitioner survey of tensions; few measured results.
## Ideas the course can use
- Solo, shared setup, and multiplayer factory are three stages; the hard problems only show when several people use one board. (→ lesson 37, 40)
- Symptoms of turning on parallel agents: many more PRs ("a factor 10"), rebases, slower and costlier CI, agents undoing each other's change, and a growing queue of approvals (features, agent incidents, factory upkeep). (→ lesson 37, 38, 47)
- Split the work before the work starts (by feature area, by code structure, down to file or function). A ticket is claimed, with the files it will touch announced, so others see overlap early. (→ lesson 37, 38)
- Give each agent its own world: machine, context, API version, database snapshot, test data, mocked outside services. (→ lesson 38, 22)
- When two agents collide: wait and retry, queue, or renegotiate the plan. (→ lesson 38, 39)
- Conflicts of intent: two changes merge cleanly and pass tests, but one changes amounts to cents and the other reports in whole units. Code did not collide; meaning did. (→ lesson 31, 38)
- Speculative merge train: check compatible changes together so that a failing one does not hold the rest. (→ lesson 38, 47)
- Review by risk, not by line count: documentation may go with little review; authentication needs a human; gradual rollout plus cheap restore and rollback lower the risk. Ask for proof (screens, video). (→ lesson 28, 53, 54)
- A shared decision log: every human decision is recorded, can be queried, and says who decided when. Agents ask options rather than open questions. (→ lesson 36, 53, 45)
- People outside engineering file work by talking to an agent on the shared board; the ticket becomes a plan; they follow the same pipeline, skills and loops as engineers. (→ lesson 40, 42, 54)
- Hand-off both ways: when an agent is stuck, open its exact context for a person, then hand back. (→ lesson 36)
- Keeping everyone informed is a duty: translate changes into each team's language. A "factory team" owns skills, context and the health of the factory, like a platform team. (→ lesson 40, 55, 56)
## Evidence and numbers
- "Almost like a factor 10 of more and more pull requests" [00:01:39] (speaker's observation; no source).
- Several people say "I'm not looking at the code anymore" [00:15:32] (anecdote).
- No measured results.
## Against the course
- Lesson 54 on review: this talk chooses review by risk, not "read everything"; consistent with the idea that review effort scales with impact. Nothing contradicts lessons 37 or 38.
## Usable material
- Diagnosis: two changes pass tests and merge; invoices show wrong totals in the report. First wrong place: no check that the two changes agree on the unit (intent).
- Prediction: with ten times more PRs, does the merge queue wait time rise slower, same, or faster than the PR count?
- Non-code: two analysts' agents both edit one budget model; one converts to thousands, one reports in units.
- Explanation prompt: why can a clean merge still be a conflict?
