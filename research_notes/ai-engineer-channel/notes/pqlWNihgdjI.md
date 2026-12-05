# From AI-Assisted to AI-Native: Building a Frontier Development Team - Clare Liguori, AWS
- id: pqlWNihgdjI · url: https://www.youtube.com/watch?v=pqlWNihgdjI · date: unknown (not in local data) · minutes: 21
- speaker / org: Clare Liguori, senior principal engineer, AWS (works on a coding assistant product)
- substance: 5
- lessons: 53, 46, 34, 48, 26
## Gist
Inside one large company, pilots with 50 ordinary teams on existing systems showed a gap between teams with less than 3x gains and teams with a median 4.5x (some over 10x). The difference was not the tool but whether the team changed how it worked. The talk lists five habits and the organizational traps that follow.
## Ideas the course can use
- Same tools, different results: teams that "sprinkled" agents on the old way of working gained little; teams that changed the work gained a step. (→ lesson 46, 53)
- Frontier behaviors: write 1 to 2% of code by hand, let agents run for hours without help, keep agents busy in parallel on a backlog. (→ lesson 34, 37)
- Habit 1, invest in agent context: each time the agent errs, ask what is missing from the skills and steering files; and also ask if an old rule still helps or only bloats context, because models improve. (→ lesson 12, 13)
- Habit 2, slow down to speed up: productivity first dropped. Teams improved tool error messages, built tools, restructured code, even changed language to one with a strict compiler. (→ lesson 46)
- Habit 3, feed agents, do not babysit them: give the means to self-check; come back only when it compiles, passes tests, has coverage. (→ lesson 26, 7, 34)
- Habit 4, make intent explicit: write the spec first; it is easier to correct a document than changes spread over a code base. (→ lesson 25)
- Habit 5, shift testing left: linters, unit, integration, performance, security checks; local mock services with fixed answers so the agent loops fast on a laptop. (→ lesson 26, 22)
- Traps: burnout from overnight prompts and tab switching; reviewing agent output is harder than writing for early-career people; leaders ask "why not faster?" during the investment months; scaling too broad too fast. (→ lesson 53, 48)
- New bottleneck: decisions and launch approvals. When code takes 1 to 2 months, a two-month decision is the long pole; favor reversible decisions. (→ lesson 48, 49)
## Evidence and numbers
- "median of 4.5x productivity improvement and sometimes more than 10x" [00:00:01] (company pilot, deployment velocity; fact candidate, company-reported)
- Pathfinder: six people built a service in "76 days" against an estimate of "30 people over 18 months" [00:01:31] (anecdote; top engineers)
- 10-day sprint: estimate down "from 90 weeks to 24" [00:03:03]; caveat: no on-call, few meetings, tasks prepared for 3 weeks
- 50 teams watched most of a year; half got "less than 3x" [00:06:06]
- Her own felt gain from earlier phases: "maybe 10 to 20%" [00:00:01]
## Against the course
- Lesson 29 (review the plan) fits. Lesson 46 says an agent-ready workspace matters; this gives measured evidence and the early dip, which the course may not state.
## Usable material
- Prediction: a team adopts agents with no changes to tests or docs; does throughput rise, dip then rise, or stay flat? (dip then rise for those who invest)
- Lever: time spent on context and tests versus throughput over weeks (J-curve).
- Diagnosis: two teams, same tool; one gets 3x less; find the part (no self-check loop, babysitting).
- Non-code analog: a campaign team writing its brand rules and checklists before delegating.
