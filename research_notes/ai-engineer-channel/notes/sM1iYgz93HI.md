# The Half Life of Agent Infrastructure — Ben Kus, Box
- id: sM1iYgz93HI · url: https://www.youtube.com/watch?v=sM1iYgz93HI · date: unknown (AI Engineer, 2026) · minutes: 19
- speaker / org: Ben Kus, CTO, Box
- substance: 3
- lessons: 24, 51, 57, 58
## Gist
Old advice for infrastructure was: pick a stack, go deep, switch rarely, because migrations hurt. For agent technology that advice fails because the best approach changes every few months. He says the half-life of agent infrastructure is "months", against 3 to 5 years for things like databases. The answer is to get good at changing: expect it, hide parts behind an abstraction, review on a fixed schedule, and switch only when your own eval set says the new way is better.
## Ideas the course can use
- Each approach was the leading one at its moment and then replaced: graph of nodes the model walks, then plan-and-act, dedicated sub-agents, a generic recursive agent with skills, an agent in a sandbox, bring-your-own harness. Same for retrieval: keyword search, embeddings, graphs, hybrid, then agents searching. A timeline for a lesson on "every part is a guess". (→ 24, → 15)
- Switch only if the new way wins on your own eval set (same input, graded on cost, speed, quality, capability), not because a paper or a boss says it is new. (→ 51)
- Put an abstraction between your product and the agent underneath so you can swap it. (→ 24)
- Review every six months by habit, even for things you like. (→ 24, → 57)
- Change is not a mistake: tell the team to expect it. The people cost is real: morale and trust in a rewrite. (→ 53, → NEW: running a factory over time)
- Buying: ask how the vendor handled the last two changes, not only what the road map says. (→ 24)
## Evidence and numbers
- "half life of an agent infrastructure, 3 to 5 years [for normal infrastructure] ... now the halflife is measured in months" [00:10:39] (fact candidate: pace of change; speaker's judgment, not a measurement)
- Box scale: over an exabyte of data, "trillion tokens", maybe 10 trillion soon [00:00:01 to 00:01:30] (company context only)
- He names one model release (Opus 4 to 4.5) as the turning point for instruction following at scale [00:08:27] (vendor name; keep out of lessons)
## Against the course
- None found. It backs lesson 24 and lesson 57 (a dark factory rots). It warns against "optimise one stack" thinking if the course teaches a fixed architecture.
## Usable material
- Story: a team rebuilt an agent on a new approach; two months later the day before launch he asked for another rebuild. Morale cost.
- Prediction: a new method appears; what decides if you switch? (eval set versus hype versus a manager's request).
- Explanation prompt: why does a migration cost more for agent parts than the course expects, and what makes it cheaper?
- Keynote style, opinion; no data.
