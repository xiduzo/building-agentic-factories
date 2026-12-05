# How METR measures Long Tasks and Experienced Open Source Dev Productivity - Joel Becker, METR
- id: k1t2xyWMUdY · url: https://www.youtube.com/watch?v=k1t2xyWMUdY · date: not in metadata · minutes: 76
- speaker / org: Joel Becker, METR (with audience discussion)
- substance: 3
- lessons: 32 (also 31, 47)
## Gist
An open table-talk session, not a prepared talk. Becker discusses the time-horizon trend, the developer trial that found a slowdown, and why the two do not agree. Most of the 76 minutes is audience questions: familiarity ("J curve"), small sample, odd population, data-science tasks, robotics. Only a few passages are lesson-grade.
## Ideas the course can use
- People are bad at estimating how long a task took, but good at saying how productive they felt. Developers believed they were faster when they were slower; self-report is not a measure. (→ lesson 32)
- Two imperfect sources of evidence with different flaws, read together, triangulate better than one: a benchmark of tasks with human baselines and a field trial on real work. (→ lesson 32)
- A time horizon depends on the scoring: counting "builds on the work later" or "mergeable" as success would cut the horizon (speaker guesses from about one hour to about thirty minutes). (→ lesson 32)
- Time horizon with monitoring: a task length an agent can do unwatched may be much longer than one it can do under close watching. A horizon is tied to the control setup. (→ lesson 32, 18)
- Real messy work (many similarly named data columns, undocumented cut-off dates, contradictory fields) defeats agents; the fix named by an audience member is to repair the data at the source. (→ lesson 46 agent-ready workspace)
- Agents shaped to the task: give an agent a task in a form close to what it handles well (text over screen clicking). (→ lesson 9)
- Interdependence: a person may do both task A and B themselves because they need to know how A was done to do B. (→ lesson 33)
## Evidence and numbers
- "Developers are slowed down by 19%" with AI allowed (experts predicted about 40% faster, developers about 24%) [from the sibling talk; here repeated in discussion, 00:39:10] (fact candidate: a field trial with 16 experienced developers showed a slowdown, March 2025).
- Median PR in the study needed zero minutes of work after review [00:45:02] (fact candidate: a high quality bar in the studied repositories).
- An unpublished hackathon with AI randomised: about 4 percentile points higher with AI, "extremely noisy" [00:22:30]; speaker says do not conclude from it.
- Sub-group plots (by hours of tool use) are weak; "you shouldn't really believe any of them" [00:17:33].
## Against the course
- Lesson 32: nothing contradicts it; the speaker adds that the 50% horizon is a convention that is debatable, and that the sample (16 experts, mature repos) is weird by design.
## Usable material
- Prediction: "Developers expect to be 24% faster. After the trial, what happened?" with the surprise as the point (see RhfqQKe22ZA for clean numbers).
- Diagnosis idea (non-code): analyst asks an agent for "P90 time between deployments"; the first wrong thing is a data field with no written definition of when a deployment starts. Fault sits at the data source, not the agent.
- Explanation prompt: why can a perceived speed-up and a measured slowdown both be true?
