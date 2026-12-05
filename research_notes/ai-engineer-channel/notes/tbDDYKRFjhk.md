# Does AI Actually Boost Developer Productivity? (100k Devs Study)
- id: tbDDYKRFjhk · url: https://www.youtube.com/watch?v=tbDDYKRFjhk · date: n/a · minutes: 18
- speaker / org: Yegor Denisov-Blanch, Stanford (software engineering productivity research)
- substance: 4
- lessons: 47, 53 (also 48, 32, 2)
## Gist
Stanford data from private git history of 100,000+ engineers at 600+ companies. Output counted as functionality delivered, not commits. AI gives an average gain of about 15 to 20%, but much of the visible gain is rework, and the gain depends on task complexity, project maturity, language popularity, codebase size and context length. Self-reported productivity is a poor measure.
## Ideas the course can use
- Counting commits or pull requests misleads: task size varies and AI adds bug-fix tasks for its own earlier code. Measure delivered functionality, not volume. (→ lesson 47)
- Rework (changing recent code) versus refactoring: AI raises raw volume but also rework, so "more code" is not "more done". (→ lesson 47, 48)
- Gain is a table, not a number: simple greenfield highest, hard brownfield lowest, and can be negative. (→ lesson 47 or NEW: where agents pay off)
- Gains fall as the codebase grows; more context hurts accuracy. (→ lesson 2)
- Expert panel as ground truth: independent experts agree with each other and predict real outcomes; a model imitates the panel at scale. (→ lesson 51 or 30)
- Surveys do not measure productivity, only morale. (→ lesson 53)
## Evidence and numbers
- "More than 100,000 software engineers", 600+ companies, mostly private repos [00:01:00 approx.] (fact candidate: study scale; speaker's own research).
- Self-estimates: "almost as good as flipping a coin" [00:06:34]; misjudged by about 30 percentile points [00:06:44]; 43 developers.
- Average gain "roughly about 15 to 20%" after rework; 30 to 40% before [00:10:08].
- Matrix from 136 teams across 27 companies [00:14:06]: low complexity greenfield 30 to 40%; high complexity greenfield 10 to 15%; low complexity brownfield 15 to 20%; high complexity brownfield 0 to 10%.
- Context test (a named paper): performance drops from about 90% to about 50% by 32,000 tokens [00:16:38].
- "Ghost engineers": about 10% of engineers in an earlier dataset [00:02:49]. Weak, side claim.
## Against the course
- Nuances any lesson that frames agent output as throughput: the same speaker says raw output overstates gain. Lesson 47 should count accepted work, which fits.
- The context-length figure is for older models; do not state it as current.
## Usable material
- Prediction: "A team adds an agent. Commits double. Is delivered work double? Pick: less, equal, more."
- Lever: share of rework versus net gain.
- Explanation prompt: why is "commits per week" a bad metric for a factory?
- Non-code: count reports sent versus reports accepted without revision.
