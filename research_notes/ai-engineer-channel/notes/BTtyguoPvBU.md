# How One Founder Manages 20 AI Coding Agents at Once - Ryan Carson, Untangle
- id: BTtyguoPvBU · url: https://www.youtube.com/watch?v=BTtyguoPvBU · date: not in metadata · minutes: 15
- speaker / org: Ryan Carson, founder and CEO, Untangle (legal software)
- substance: 3
- lessons: 37, 41 (also 36, 38, 54, 55)
## Gist
A founder describes how he runs about twenty builder agents. Humans set priorities; a "manager" agent that never writes code reads a ticket board (one ticket, one change), pulls tickets by dependency, and talks to the builders so the human does not. Builders loop with a review agent up to three times, then escalate. Each builder records a video of the feature working, and the human must watch it before shipping. A merge-queue manager coordinates shared resources. The last third is about hiring by screen recording. Single company anecdote, one named tool.
## Ideas the course can use
- Management of agents resembles management of people: manager, builders, reviewers, a queue. The manager agent never does the work itself. (→ lesson 37, 41)
- Human talks only to the manager; never into builder sessions. The number of builders (5 to 25) is set by how much the human can follow, not by compute. "Push too hard and you spin out of control." (→ lesson 37, 41, 47)
- The manager's habit of checking on builders is forced by a timer script (every 15 minutes), because "it's not deterministic" to trust the agent to remember. (→ lesson 34, 25)
- Escalation ladder: builder and reviewer loop up to three times, then manager, then human. (→ lesson 30, 36)
- A QA agent is a separate child session; extra agents are cheap as long as they do not block the merge queue. (→ lesson 30, 47)
- Proof for the human: a recorded video of the feature with test results; the human watches it. "This is the part where you want to cut corners." The speaker nearly approved from a phone without seeing it. (→ lesson 28, 36, 54)
- Shared resources collide (database migration numbers); a merge-queue manager agent hands them out. Sessions message each other to unblock. (→ lesson 38, 39)
- Hiring: rank candidates on how well they operate an agent (screen recording of a real feature), judged by a model, then a paid 16-hour project; calls last. The speaker did not trust the model's ranking at first and later judged it right. (→ lesson 55, 41)
## Evidence and numbers
- "Up to about 20 builder agents" per manager; "five to probably 25" [00:03:12]; review loop "three review max" [00:05:32]; automation every "15 minutes" [00:04:43] (self-reported settings, no data).
- Hiring: 45-minute video, top five get 16 hours of paid work [00:11:47, 00:13:18].
- "This will change tomorrow and probably will be useless a week from now" [00:07:57].
## Against the course
- Lessons 37 and 41 treat parallel agents as scalable; here the limit is the human's attention, stated openly. Compare with MLhAA9yguwM (parallel agents unsuitable for non-technical users) and fTUinMqA1XQ.
## Usable material
- Diagnosis: twenty builders, all PRs green, human approves a feature from a phone screenshot; it is broken. First wrong: the human review step was shortcut.
- Prediction: raise builders from 10 to 30 with one manager; what is the bottleneck (compute / merge queue / the human)?
- Non-code: a manager agent for a campaign with twenty asset-makers; the human watches a preview video of the landing page, not the brief.
- Lever: number of builders against time-to-review per change.
