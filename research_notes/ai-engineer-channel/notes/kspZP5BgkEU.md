# AI Writes the Code. So What's Left for Engineers? - Laurie Voss, Arize AI
- id: kspZP5BgkEU · url: https://www.youtube.com/watch?v=kspZP5BgkEU · date: unknown (not in local data) · minutes: 27
- speaker / org: Laurie Voss, head of developer relations, Arize AI
- substance: 4
- lessons: 53, 48, 25, 51
## Gist
When code is nearly free, the bottleneck moves: first to review, then perhaps to operations and security, and finally to deciding what to build and what "good" means. That last part lives in people's heads and does not transfer between businesses. The speaker's bet is that engineers become "product engineers" who turn judgment into specs, rubrics and evals, and that the junior ladder needs rebuilding.
## Ideas the course can use
- Theory of constraints: speeding up a step that is not the bottleneck gains nothing; when you fix the bottleneck it moves. Lets learners predict where the next queue forms. (→ lesson 48, 47)
- "The cost of producing plausible work collapsed; the cost of knowing whether to trust it stayed the same." (→ lesson 48, 31)
- Passing tests is not "would a maintainer merge this": a benchmark that asks the merge question gave a much lower pass rate than the tests-pass one. Tests measure part of "good". (→ lesson 26, 27)
- Machine reviewers found real bugs but different ones; none agreed, so run several and never rely on one. (→ lesson 30)
- Skipping review entirely was tried and "was a disaster"; a coding-agent outage run led one firm to require senior sign-off. (→ lesson 48, 49)
- Accidental versus essential complexity (Brooks): typing got fast, the hard part (the problem itself) did not. (→ lesson 25)
- Writing down what good means is the product: spec, rubric, eval; a reviewer tool turned every thumbs-down into a rule (44,000 rules). (→ lesson 51, 25)
- Advice: review only high-blast-radius code; delegate whatever is cheap to verify; measure shipped work and whether reviewer comments get acted on, not lines written; "the last reviewer is production". (→ lesson 49, 51, 48)
- Junior ladder: small well-specified tickets used to train people; agents now do that; people need to learn to sit with a baker and write a spec. (→ lesson 53)
## Evidence and numbers
- Autonomous-agent users "write 741% more code ... ship only 30% faster" [00:03:03] (fact candidate; speaker gives no source on audio, citations on slides)
- Human review accuracy "falls off radically after about 450 lines of code per hour" (a Cisco study ~20 years ago) [00:03:03] (fact candidate, needs source)
- A merge-question benchmark: pass rate "falls from 87% to 54%" [00:06:04] (fact candidate)
- A coding assistant does "more than one in five" code reviews on a code host [00:04:33] (ages fast)
- Job postings for forward-deployed engineers "rose 800% in 9 months of 2025" [00:16:38] (fact candidate)
## Against the course
- Lesson 29 ("review the plan, not the diff") and 48 agree. The speaker keeps a human on high-blast-radius code; compare with lesson 54 on dark factories (the speaker says full no-review failed).
## Usable material
- Prediction: after review is automated, where does work queue next (operations, security, spec)?
- Explanation prompt: why can a change pass every test and still not be mergeable?
- Non-code example: "keep track of my orders" means different things to a bakery and to a parts store (campaign, report equivalents).
- Diagnosis: output rate up 8x, shipped rate up 1.3x; find the station where work piles up.
