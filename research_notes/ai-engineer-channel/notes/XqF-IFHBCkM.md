# Redesigning How Software Gets Built With AI Agents — Sonar & McKinsey Panel
- id: XqF-IFHBCkM · url: https://www.youtube.com/watch?v=XqF-IFHBCkM · date: unknown · minutes: 19
- speaker / org: a McKinsey moderator, the CEO of Sonar, and the former CEO of a PR-review startup now at Sonar
- substance: 3
- lessons: 42, 53
## Gist
A panel on why most companies have agents but few see business impact. Their three factors are redesigned workflow, tooling, and the people part (roles blur, operating model changes). The strongest part is a description of how trust grows in steps, from reviews that only comment, to blocking, to auto-fix, to auto-approve, to auto-merge.
## Ideas the course can use
- A trust ladder with evidence at each rung: users first read reviews and CI analysis; when the findings prove precise, they let them block; then allow auto-fix; then, when fixes pass the build without new problems, auto-fix on every PR; then auto-approve for named parts of the code or kinds of change; then auto-merge. "It doesn't come immediately. It comes with using the system, building trust ... that the agent is precise" [00:15:49]. (→ 53, → 41, → 48)
- Autonomy is scoped by rules: "if you're touching this part of the code base, it's not critical" then auto-approve. (→ 48)
- Three maturity levels: tasks done by agents with people guiding and validating (most firms), versus end-to-end automated flow with human oversight (few). (→ 53)
- Pilots do not scale: "80-90% say they deployed AI ... less than a third" see business impact [00:00:01]. (→ 53, → NEW: why pilots do not scale)
- Lighthouse teams do not spread by example alone: "that role modelling gives you part of the way ... the next piece of getting them to think differently ... is one of the critical missing links" [00:04:44]. (→ 53)
- Measure first: set a baseline of throughput, quality, how often work returns to the start, and sentiment, before adding agents. Not "token maxing". (→ 47, → 48)
- Make implicit knowledge explicit: what "my company likes" in code, dependencies and style must be written down. (→ 16)
- Critical thinking: the model "always gives you very high conviction plausible output ... never admits to any doubt" [00:12:42]; the person's job is knowing where to poke, like with an intern. (→ 41, → 12)
- Roles blur; the generalist matters more than a deep specialist; small atomic teams are resisted by role silos. (→ 53)
## Evidence and numbers
- "80-90% of the companies ... say we have deployed AI or agents ... less than a third" see impact [00:00:01] (consultancy research; fact candidate with source needed, dated).
- Sonar started "as an open-source project 18 years ago" [00:03:13] (not needed).
## Against the course
- The CEO says "I don't think there's going to be a world in which you can be completely hands-off" [00:11:10] yet the other panelist predicts fully autonomous creation-to-merge within a year. The panel itself disagrees; the course's top-level autonomy lesson should show both.
## Usable material
- Prediction: "Reviews have been precise for a month. What is the next rung?" (block on critical issues, not auto-merge).
- Explanation prompt: "Why is auto-approve limited to parts of the code that are not critical?"
- No first-hand failure story; vendors on stage.
