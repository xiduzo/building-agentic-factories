# The State of AI Code Quality: Hype vs Reality
- id: rgjF5o2Qjsc · url: https://www.youtube.com/watch?v=rgjF5o2Qjsc · date: n/a · minutes: about 20
- speaker / org: Itamar Friedman, Qodo (code-review vendor)
- substance: 2
- lessons: 48 (also 30)
## Gist
Writing code got faster, but quality did not follow. Friedman collects survey numbers from three vendor reports (his own, a code-quality vendor, a third) and argues that gains stop at a "glass ceiling" until you add agent workflows for quality, fed with good context. It is also a pitch for his review tool.
## Ideas the course can use
- Quality has two axes: stage of the life cycle (plan, write, review, test, deploy) and level (the code itself versus the process around it, such as who owns an outage). (→ lesson 48)
- Output rises, so review load rises: more tasks, many more change requests, longer review per change. Same bug rate per line still means more bugs in total. (→ lesson 48)
- Rules given to a code agent are "mostly followed", not fully followed; so a rule needs a check that does not depend on the agent obeying. (→ lesson 30)
- A review step can enforce a process rule (for example "block if test coverage is low"), so one gate covers a process problem. (→ lesson 48)
- Context is the first thing people want better, for both writing and review; standards files count as context. (→ lesson 29)
- A "vibe-checked" review: a shipped review prompt told the agent to skip one class of fault, so the review had a built-in blind spot. (→ lesson 30)
## Evidence and numbers
- "67% of developers have serious quality concerns" about AI code [00:08:00 approx.] (fact candidate: trust is low; survey by vendor).
- About 97% more PRs opened and about 90% more review time [00:08:20 approx.] (fact candidate: review load; secondhand).
- "17% of a million PRs include high severity issues" [00:13:50 approx.] (vendor data from own tool; no before/after).
- 80% of the time developers do not trust the context the model has [00:14:30 approx.].
- Heavy use of AI for testing doubles trust in AI code [00:12:30 approx.]. Trust is not quality; note this.
- All survey figures are self-reported and from vendors. Weak evidence.
## Against the course
- Mild: it says output of 2x to 10x is not seen across the whole cycle; lessons that talk of speed-up must not imply it.
- Its "double trust" finding warns that feeling safe and being safe differ; fits lesson 48 but is not evidence.
## Usable material
- Prediction: output triples, bug rate per line stays the same. What happens to the reviewer queue?
- Non-code: a report agent told "skip denial of service" style exclusions: a blind spot written into the reviewer prompt.
- Recall: the two axes of quality.
