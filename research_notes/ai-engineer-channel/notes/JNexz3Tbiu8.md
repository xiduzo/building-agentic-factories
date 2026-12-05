# Build the Workshop Before the Software Factory
- id: JNexz3Tbiu8 · url: https://www.youtube.com/watch?v=JNexz3Tbiu8 · date: unknown (meta empty) · minutes: 20
- speaker / org: Armin Ronacher, Earendil
- substance: 4 (own data, a counter-view to "build the factory")
- lessons: 46, 44, 48, 34
## Gist
Build the workshop (the craftsperson's own setup) before the factory. The speaker's agent harness did not change for a year, yet models improved a lot, so most prompting tricks and plugins stopped mattering. What did not change is human attention, which paces the work. Making more is easy; maintaining, pushing back and agreeing with other people are not.
## Ideas the course can use
- Human attention is the limit. Prompts per day stayed flat at about 120 to 190, while agent active time rose from less than a working day to many times one. (→ lesson 48)
- Many projects started (141), few kept alive (10 to 15 get regular commits). Starting is cheap, maintaining is not. (→ NEW: the cost sits in maintenance)
- Agents are rewarded for finishing a goal, which is not the same as what you want over time. Knowing when to push back is a skill ("true skill versus agent skill"). (→ lesson 48)
- Keep up with a long run: ask the agent to write a short typeset summary before it verifies (about 70 percent in), so the human reviews the summary, not the code. (→ lesson 48)
- Unattended runs need restart, suspend and resume, also to save sandbox cost while waiting on cheap, slow inference. (→ lesson 45)
- Code mode: the agent writes a small workflow with cheap classifier models at each decision, instead of thousands of tools in context. (→ lesson 44)
- Standards between people are still hard; many forks, few upstream changes. (→ NEW: shared formats)
## Evidence and numbers
- "the 90th percentile ... was about two and a half minutes ... now ... 14 minutes and more" [00:03:27] (fact candidate: longer agent runs; his own sessions)
- "between 120 190 something like this prompts that I'm pushing per day" [00:06:19]
- "141 different projects ... committing on a regular cadence ... between 10 15" [00:06:55]
- "the harness has not really changed in a year" [00:01:30]; "Very few of them are still necessary" [00:02:17]
- Corrections per session fell with each model [00:02:49] (his own data, one person)
## Against the course
- Lesson 46 (and the factory theme) say the line builds the workspace first. This talk agrees, but says attention, not tooling, is the limit, so a factory that outruns review fails.
- Named tools appear in the talk; keep out of lessons.
## Usable material
- Failure: an open source project fully automated, then switched off because the owner stopped caring (maintenance needs a human who cares).
- Prediction: "Agent run time goes up 5 times; prompts per day stay flat. What grows?" (review load).
