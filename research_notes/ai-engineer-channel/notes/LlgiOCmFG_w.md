# Fixing the PR Bottleneck
- id: LlgiOCmFG_w · url: https://www.youtube.com/watch?v=LlgiOCmFG_w · date: n/a · minutes: 23
- speaker / org: Matt Pocock, AIHero
- substance: 4
- lessons: 48, 29 (also 30, 40)
## Gist
When agents start work and push more code through, you need brakes, or you get a "slop cannon". Pocock layers three brakes: cheap automated checks, an automated reviewer that hunts for lies in those checks, and a human review made fast by a PR written for the human. The point is that review quality sets how much a person must look at.
## Ideas the course can use
- Accelerators (triggers by code: issue classifier, database alerts) versus brakes (checks, review, human). A factory with only accelerators floods the reviewer. (→ lesson 48)
- Three layers like a cake: deterministic checks, agent review, human review; each layer exists to cut the load on the next. (→ lesson 48)
- "Checks can lie": a green CI is not "ready to merge". Later layers are lie detectors for earlier layers. (→ lesson 48, 30)
- Three kinds of lying check: a test that restates the implementation, a test tied to file structure not behavior, a test that cannot fail because everything is stubbed. (→ lesson 30)
- Do not load coding standards into the implementer: its context is already full with explore, change, debug. The reviewer has spare room, so standards go there. Two passes: make it work, then make it good. (→ lesson 29)
- Do not outsource the reviewer; grow your own standards file. The reviewer should commit fixes, not post comments, because comments become more work for the human. (→ lesson 48)
- One-way door versus two-way door, plus blast radius, as a "merge danger" label on each change; review the one-way doors hard, skim the rest. (→ lesson 48)
- Show the change as a picture or short pseudo-code, to make "what and why" quick. (→ lesson 48)
- Review the system that made the work, not only the work: "never write the same comment twice". A retro step turns review comments into new checks and standards. (→ lesson 48, 44)
- Code is the environment the agent works in; bad code begets bad code. (→ lesson 29)
## Evidence and numbers
- "Green CI: does it mean the code is ready to merge? No." [00:04:30 approx.] (supports: checks are not proof).
- Deep modules (small interface, big hidden implementation) give fewer structure-sensitive tests [00:08:40 approx.].
- No measured data in the talk; all is the speaker's practice.
## Against the course
- None found. It supports a layered view; it mildly disagrees with any lesson that says to put all standards in one shared instruction file for every agent.
## Usable material
- Diagnosis: green checks, yet the work was wrong. The test only restated the code. Learner finds the layer that lied.
- Prediction: a change sends an email to 60,000 people. One-way or two-way door?
- Non-code: a report agent where a "check" only counts that a source list exists, not that claims match sources.
- Explanation prompt: why put standards in the reviewer, not the implementer?
