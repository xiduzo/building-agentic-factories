# Harness Engineering: How to Build a Software Factory
- id: X6l4lpA0_NY · url: https://www.youtube.com/watch?v=X6l4lpA0_NY · date: unknown · minutes: 21
- speaker / org: Dru Knox, Tessl (head of product and design)
- substance: 3 (clear loop vocabulary; second half is a product pitch)
- lessons: 44, 55
## Gist
A software factory is a system where agents produce everything users get, and the team builds the factory. To get there you tune three loops: an inner loop (cheap checks while the agent works), an outer loop (costly checks once the PR is up) and a meta loop (watches logs, PRs and feedback, and fixes the cause of repeat mistakes). Steps: first a legible control plane, then access for agents, then improvement loops.
## Ideas the course can use
- Two measures that differ: autonomy (how often a human must correct) and automation (how much you let it run without review). High autonomy with low automation is possible when you do not yet trust the output [00:03:28]. (→ 44, NEW: autonomy vs automation)
- Inner, outer and meta loop by cost and timing: cheap and frequent, costly and once per change, and a loop outside the work that feeds mistakes back into both. (→ 44, 31)
- Make every touchpoint legible: work starts as a ticket, runs headless in a sandbox, ends as a PR with human comments, so tools can read what went wrong [00:11:39]. (→ 43)
- Improvement work is unplanned, competes with shipping, and teams skip it; so you get stuck on a plateau [00:10:05]. (→ 31)
- Measures to track: manual takeovers, human PR comments, share of PRs started with no human input [00:19:39]. (→ 31, 55)
- Payoff claim: the backlog of fixes goes away, so quality can rise, not only speed [00:05:03]. (opinion)
## Evidence and numbers
- No data. It is a framework plus a product demo. The "40% there" line is an invented example.
## Against the course
- Lesson 44 stations are fixed steps between agent steps; he adds the meta loop that changes the stations over time. Check that the course says who changes a station and from what evidence.
## Usable material
- PREDICTION: "A team cuts human PR comments from 10 to 2 per PR but quality scores stay flat. What does that say?" (autonomy up, quality constant = the goal).
- Explanation prompt: name one check for the inner loop and one for the outer loop of a report-writing factory, and say why each sits there.
- Non-code: a finance close where a nightly job lists corrections made by people and turns each into a rule.
