# Building pi in a World of Slop — Mario Zechner
- id: RjfbvDXpFls · url: https://www.youtube.com/watch?v=RjfbvDXpFls · date: unknown (not in meta.json; mentions 2026) · minutes: 18
- speaker / org: Mario Zechner, author of a minimal open-source coding agent ("pi")
- substance: 4 (strong, opinionated account of what a minimal harness is and why agent errors compound; speaker's views, few measurements)
- lessons: 18, 24 (also informs 48, 49)
## Gist
In three acts. First he explains why he built a minimal coding agent: the popular tool changed his context behind his back, with a changing system prompt, injected reminders and no visibility. Second, open-source projects drown in agent-made pull requests. Third, his main argument: agents add errors faster than a team can find them, learn nothing, and feel no pain, so slow down and read the critical code yourself.

## Ideas the course can use
- "My context wasn't my context": the harness rewrites the system prompt, tool list and inserts reminders ("may or may not be relevant") between turns, which confused the model and broke workflows. A learner should know a harness shapes what the model sees. (→ lesson 18, → lesson 24)
- Minimal harness evidence: a benchmark harness with one tool (send keystrokes to a terminal session and read the output) scored among the best, above the model makers' own harnesses at one point. Supports "every part is a guess". (→ lesson 24)
- Models are trained inside harnesses, so a long "you are a coding agent" prompt is wasted. The model already knows the job. (→ lesson 24)
- Approval pop-ups are "not a smart security mechanism"; he runs without them and builds controls to fit his needs. (→ lesson 19)
- Compounding errors: "compounding booboos ... with zero learning and no bottlenecks and delayed pain." One human adds few errors per day; ten agents add many more than anyone can find. (→ lesson 48)
- A review agent "catches some issues", but it shares the same bias (the ouroboros). (→ lesson 48)
- A "sufficiently detailed spec" is a program; where the spec has gaps, the model fills them with what it learned from average code. (→ lesson 39, → lesson 26)
- Agent decisions are local; in a big code base the agent "patches locally and breaks globally". (→ lesson 17)
- Tests written by the same agent cannot be trusted as the only check. (→ lesson 26)
- Good agent tasks: scoped so the agent can find all it needs, or with a function that scores the result; non-critical or boring work; reproduction of issues. (→ lesson 49)
- Critical code: read every line; "that friction is the thing that builds the understanding of the system in your head." (→ lesson 49, → lesson 48)
- An open-source maintainer's filter against agent pull requests: auto-close with a note asking for a short human-written issue; agents do not come back to read it. A gate that only a human passes. (→ lesson 49, → NEW: cheap friction as a filter)

## Evidence and numbers
- "Terminus scores higher, mostly even higher than the native harness of that model" on a leaderboard from December 2025 [00:04:54] (fact candidate, needs the leaderboard source and date).
- "scored sixth place" on the same benchmark in October before the tool had compaction [00:09:25].
- "90% of code on the internet is our old garbage" [00:12:31] (opinion, not a measurement).
- "long context windows are a hack" [00:15:34] (opinion).

## Against the course
- Lesson 19 says a prompt before every action protects less than it seems. Zechner agrees and goes further: no prompts at all by default. That is a person's choice for his own machine; it conflicts with the course only if a lesson treats approval as a basic default.
- Lesson 48 says review is the bottleneck. He says the answer is to cap generated code, not to add reviewers or a reviewer agent.

## Usable material
- DIAGNOSIS: "10 agents, two weeks: abstractions, duplication, backwards compatibility everywhere; then a bug no agent can fix." Find where the work first went wrong (accepting unread code in a critical area).
- Non-code: a campaign agent adds "defence in depth" to every email; a person stops reading; a wrong claim ships.
- Prediction: "ten agents, one reviewer; what happens to errors found per day versus added per day?"
