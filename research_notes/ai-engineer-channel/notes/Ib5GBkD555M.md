# Why Software Factories Fail
- id: Ib5GBkD555M · url: https://www.youtube.com/watch?v=Ib5GBkD555M · date: unknown (not in meta) · minutes: 19
- speaker / org: Dex (Human Layer; speaker name not stated in the transcript)
- substance: 4
- lessons: 57, 48, 49, 54, 55
## Gist
The speaker argues that a "lights-off" factory that nobody reads fails because models cannot keep a codebase maintainable, and no harness or loop fixes that: coding models are trained on tests that pass, and nothing in the reward penalises bad design. His team tried it in July 2025 and went back. His answer: plan up front (product, architecture, program design, vertical slices), then read every change. 30 minutes of planning saves hours of review.

## Ideas the course can use
- Why dark factories rot: the training signal rewards "tests pass", not "easy to change later". Cost of bad design shows up in months, too late to teach. So quality that no check measures decays. Matches "a machine must check it". (→ lesson 57, 51)
- Review is the bottleneck: build step fell from days to minutes, human review and test did not. Adding agent review "raises the floor" but does not remove it. (→ lesson 48)
- The same line shape, with the loop closed: incidents and user feedback routed straight into the factory, so the owner only fills the queue and reviews. Each closed loop adds load to review. (→ lesson 55, 57)
- Plan before build, in layers of rising detail: product review, architecture, program design (types, signatures, call stacks), vertical slices with checks between phases. Shared plan lets review check "is this what we agreed". (→ lesson 55, 44; → NEW: plan layers as a station)
- "If you're drowning in PRs, you actually have too many bad PRs." Rework burdens reviewer and author. Fix the input, not the review speed. (→ lesson 48, 49)
- Small changes can go straight to the agent; plan only for large ones. (→ lesson 49)
- Judge models "can only go so far": if the model knew what good looks like it would write it. (→ lesson 51, 7)
- Agents struggle on brownfield work after "maybe 3 to 6 months". (→ lesson 57)
- Models trained on one harness beat third-party harnesses that cannot train in theirs. (→ lesson 5)

## Evidence and numbers
- "agents really start to struggle after maybe 3 to 6 months" [00:08:11] (speaker's experience)
- "in July 2025, we tried this. We went full lights off" [00:08:16] (own case, no detail on outcome numbers)
- Review quality report: more comments, longer comments, many pull requests merged with no review, incidents and bugs per developer up [00:01:42] (cites an outside report; check the source before use)
- "term software factory was defined at a NATO conference in 1968" [00:03:44] (history fact candidate; claim by speaker, verify)
- "30 minutes over here in pre-planning and alignment can save you hours in review" [00:16:50]
- He admits: "I cannot prove this because there are no good benchmarks" for maintainability [00:09:50]

## Against the course
- Lesson 54/57: course teaches light or dark as a choice; speaker says dark fails for long-lived code and tells people to read. Use as the "defend" side; his evidence is one team and a training argument he cannot prove.
- Lesson 49 (gate by consequence): he reads everything, a coarser stance than gating by risk; small changes skip planning, which echoes lesson 49.

## Usable material
- Diagnosis: a one-line change breaks three other parts ("shotgun surgery"); first wrong step is a unit-test-only reward that let a try/catch and type casts through.
- Prediction: build time drops from days to minutes; where does the queue form now?
- Explanation prompt: why does passing tests not prove the code is easy to change?
- Non-code: a report factory where a numbers check passes but the argument structure decays.
