# How AI is changing Software Engineering: A Conversation with Gergely Orosz, @pragmaticengineer
- id: CS5Cmz5FssI · url: https://www.youtube.com/watch?v=CS5Cmz5FssI · date: unknown · minutes: 27
- speaker / org: Gergely Orosz (The Pragmatic Engineer), interviewed on stage
- substance: 4 (second-hand but first-rate stories on measuring AI use, and why big firms build their own agent infrastructure)
- lessons: 53, 47, 48
## Gist
He describes "token maxing": at large firms, token use is shown on leaderboards and counts as one data point in performance reviews, so some engineers burn tokens to look busy. He also explains why large companies build internal agent platforms, what is changing in the engineer's role, and why team productivity is harder to show than individual productivity.
## Ideas the course can use
- Goodhart in practice: when token count or spend is measured and ranked, people raise the number, not the value. Examples he heard: ask an agent to summarise the docs and ask questions "even though it doesn't do a good job" so the count goes up; run autonomous agents "to build junk". (→ 47 cost per accepted result, 53)
- Leaders push use because they cannot see value yet and fear falling behind; a target on use ("use it or we talk") became a minimum spend per month at one firm. (→ NEW: measuring input instead of accepted output; 47)
- Old parallel: lines of code and pull request counts were also gamed. (→ 47)
- Large firms build their own platform: a background coding agent tied into the monorepo, a gateway for tools, on-call tooling reworked, code review that sorts changes by risk. Reasons: low-risk way to get hands-on, code too large for any context window so custom solutions beat off-the-shelf, and AI-labelled projects get funded. (→ 46 agent-ready workspace, 49)
- Role collapse: tester, then operations, then product work folded into the engineer; fewer people per team; more seniority expected. (→ 53)
- Orchestrating agents is not managing people: no people problems, faster feedback, "like a mech suit". (→ 53)
- Skill is learned by doing, theory does not help much, and workflows must be re-learned when the team changes. (→ NEW: adoption is practice, not knowledge)
- Enabling non-engineers to build may raise team output more than speeding up the engineer. (→ 53, non-code readers)
## Evidence and numbers
- Study quoted by the host: people "felt 20% more productive" but were "20% less productive" in a controlled test of "30 people" with one outlier [00:09:39] (second-hand; small sample, early 2025 tools; fact candidate only with the original source).
- A firm sets a minimum monthly token spend, about "$175" per person, per a source Orosz relays [00:03:40] (second-hand, unnamed).
- A tractor maker's engineering VP said "two pizza teams are now just one pizza teams" [00:13:30] (anecdote).
- A company's chief gave one engineer a week to use AI tools and fired one engineer after [00:07:02] (second-hand story about a named firm; handle with care).
## Against the course
- Nuance for lesson 47 and 53: cost and use are already measured at some firms, but as input, which creates the wrong incentive. The course should say "count accepted results, not tokens".
- Observed: individual speed is clear; team speed is "a question mark". Matches 48, adds evidence.
## Usable material
- Diagnosis (first-hand-ish, second-hand to him): a dashboard shows token use per person; use rises, shipped value does not. Clue: the metric is input. Learner finds where the signal went wrong: the measure.
- Prediction: "A leaderboard ranks teams by tokens used. What happens to the number and to the value?"
- Non-code: a marketing team ranked by number of drafts generated.
