# Better AI Models Won't Fix Your Engineering Team — Nicholas Arcolano, Jellyfish
- id: Ve2bAarPA2I · url: https://www.youtube.com/watch?v=Ve2bAarPA2I · date: n/a · minutes: 16
- speaker / org: Nicholas Arcolano, Jellyfish (engineering analytics; about 1,300 companies)
- substance: 5
- lessons: 48, 53
## Gist
Using telemetry from about 50,000 engineers at 447 companies, he splits the variation in merged-PR throughput per engineer: tool (model plus harness) under 1%, how well you use it (skills, rules) about 3%, how much you use it about 9%, where you work (company two thirds, team one third) about 12%, the individual is the largest piece. A natural experiment (a tool vendor pushing one model) moved model share a lot and output not at all.
## Ideas the course can use
- Model choice is a small lever; skills use, spend, environment and the person are bigger. Leaders control the environment. (→ lesson 53, 47)
- Natural experiment: a UI change shifted many engineers to another model; no correlation with output change. (→ lesson 53)
- Skills: almost half of engineer-weeks show no skill use and only 12% a high level; high use (30+ runs per engineer-week) is a bump of about 30% in throughput, bigger than changing model family. (→ lesson 53; skills lessons)
- Tokens: more tokens, more output, with a saturating curve; top 10% vs median is roughly double output for about 10x the tokens. (→ lesson 47)
- Same spend, different company: 2x spread between top and bottom 10% of companies; 3.5x spread across engineers. (→ lesson 53)
- AI does not reshuffle who is best: about 44% leave the top quartile each half year before AI, 41% after. (→ lesson 53)
## Evidence and numbers
- "less than 1%" tool, 3% how well, 9% how much, 12% where you work [00:06:29] (fact candidates; vendor analysis of merged PRs, observational)
- 50,000 engineers, 447 companies, 2026 Cursor and Claude Code users; 500,000 developer-weeks in token curve
- Speaker admits there is no quality metric in this analysis (merged PRs only).
## Against the course
- Any lesson implying "pick a better model" fixes slow delivery: this says it barely moves throughput. Note the output metric is PR count, which other talks in this batch call a vanity metric (see JvosMkuNxF8, TJPInBjhE4Q).
## Usable material
- Prediction: "Whole company switches to the newest model. Predict the change in merged work." (answer: near zero)
- Lever: spend vs output with diminishing returns.
- Explanation: why is a team's environment a bigger lever than its tool?
- Golf analogy (clubs, lessons, time, course) is the speaker's; do not copy.
