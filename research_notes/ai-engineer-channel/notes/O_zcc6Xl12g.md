# All Code Is Slop (Except Mine)
- id: O_zcc6Xl12g · url: https://www.youtube.com/watch?v=O_zcc6Xl12g · date: n/a · minutes: 18
- speaker / org: Lauren Tan, SpaceXSI
- substance: 4
- lessons: 48, 30 (also 18, 49, 23)
## Gist
Her team shipped about 11,000 pull requests in a month with a revert rate near half a percent. Method: an "inverse pyramid" where code itself constrains agents first (architecture, lint rules, types, tests), then runtime and formal verification, and only last prose rules. Every correction becomes a deterministic check; review shrinks to verification artifacts.
## Ideas the course can use
- Inverse pyramid: deterministic layers first, then verification, then prose (rules files). Prose needs judgment and is not enforced. (→ lesson 18, 12)
- When you correct an agent, add a check instead of a line in the rules file. (→ lesson 49)
- The code base is the biggest input: bad patterns get copied by the next agent ("weeds"). (→ lesson 12)
- Ban what needs nuance: one hard-to-use feature banned in product code removed a whole class of review comments. (→ lesson 9)
- Context through directory structure with import bans between two areas. (→ lesson 46)
- Agents write justifications for bad quick fixes in comments; she banned most comments. (→ lesson 28)
- Review artifacts: videos, screenshots, diagrams. Feature map as shared vocabulary; reusable driver tools cut tokens. (→ lesson 30)
- Spend tokens on verification: one engineer says 70% of daily tokens. (→ lesson 47)
- Automating a sloppy inner loop only makes more slop. (→ lesson 44)
## Evidence and numbers
- "11,000 pull requests" in a month by the team [00:13:40]; she shipped about 3,000 herself [00:00:30 approx.].
- Revert rate "about half a percent", steady [00:14:27]. 227 contributors in October [00:14:06].
- "70% of her daily tokens go into verification" (another engineer, quoted) [00:12:11].
- Took her "six months" to reach the point [00:01:43]. All own-team claims.
## Against the course
- Lesson 48 (review is the bottleneck): she says review disappears once checks are strong, "nothing left to review". Present as one end of a range.
## Usable material
- DIAGNOSIS: timers spread through the app; clue: comments that justify each quick fix; fault: an architecture clash patched by agents.
- Prediction: "a rule in the instruction file or a lint rule: which holds after a month?"
- Non-code: a style guide enforced by a checker in a report pipeline.
