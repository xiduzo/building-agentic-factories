# Mergeable by default: Building the context engine to save time and tokens — Peter Werry, Unblocked
- id: 5ID22ACI7IM · url: https://www.youtube.com/watch?v=5ID22ACI7IM · date: n/a (not in meta) · minutes: 101
- speaker / org: Peter Werry, Unblocked (context-engine vendor)
- substance: 4
- lessons: 11, 15, 48, 12, 16
## Gist
An agent starts every task at ground zero. A "context engine" supplies the context it needs, and none it does not, so output fits the team's history and habits. He names three myths (plain search over docs is enough, more tools is enough, a bigger window is enough) and four hard lessons from building one. The pitch is thin; the failure modes are general.
## Ideas the course can use
- Access is not understanding: wiring many tool connections gives the agent reach, not the links between facts or the reasons things are as they are. (→ lesson 10, → lesson 15)
- Satisfaction of search, borrowed from radiology: the agent finds the first thing that explains the task and stops, while the decisive fact sits in a past chat or incident report. Radiology has protocols against stopping early. (→ lesson 15, → NEW: why agents stop searching)
- What matters sits under the surface: code that compiles is the top of the iceberg. Below: original intent, what the team rejected before, why a thing was deleted. (→ lesson 11, → lesson 48)
- Conflicting sources: newest wins fails; "main branch is true" fails too, because sometimes the target state matters, not the current state. Show the conflict to the human instead of hiding it. (→ lesson 11, → lesson 48)
- Do not cache answers and serve them again; reusing past answers as context pulls the result toward the mean and spreads old mistakes. (→ lesson 16)
- Permissions must travel with the context: a private-channel fact is used only for a person who may see it. Summaries that mix sources cross boundaries. (→ lesson 11)
- Best payoff is at plan and at review, because a reviewer without organisation context cannot see the reason for a change. (→ lesson 48, → lesson 25)
- Doom loop: the human keeps re-steering; the worst case is a long unattended run that finishes wrong. (→ lesson 48)
## Evidence and numbers
- Same task: "2 and 1/2 hours ... 21 million tokens" without the engine, "25 minutes and 10 million tokens" with it [00:23:05] (one vendor run, the speaker says the numbers are "wonky"; weak fact, an illustration only)
- "access doesn't equal understanding" [00:08:31]; "satisfaction of search" [00:09:31]; "do not cache the answer" [00:24:50]
- A larger window: "most organizations have more than a million tokens worth of context" [about 00:12:00] (claim, no source)
## Against the course
- Lesson 15 teaches search and lazy loading as the fix; this talk says search alone makes the agent stop early and burn tokens. Add a limit to lesson 15.
## Usable material
- Diagnosis: an agent removes "legacy" code that supports an old method. The reason lived in an old discussion. Find the step where the reason was never loaded.
- Prediction: two sources disagree, one newer. Which should win? (neither always)
- Non-code: a campaign brief that repeats a rejected idea because nobody wrote down the rejection.
- Explanation prompt: why does a bigger window not solve this?
