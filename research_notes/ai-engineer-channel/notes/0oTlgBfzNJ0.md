# The ROI of AI: Why you need Eval Framework - Beyang Liu
- id: 0oTlgBfzNJ0 · url: https://www.youtube.com/watch?v=0oTlgBfzNJ0 · date: unknown (2024) · minutes: 25
- speaker / org: Beyang Liu, CTO of Sourcegraph (vendor of a coding assistant)
- substance: 3
- lessons: 51, 47
## Gist
How do you measure what an AI tool is worth to an organisation? Liu lists six frameworks his customers use, from "cut staff" to A/B tests to surveys, and says none is perfect. He argues that measuring AI return reduces to measuring developer productivity, which nobody can do precisely, so set clear success criteria instead.
## Ideas the course can use
- Six ways to judge value, from rigorous to loose: (1) roles eliminated; (2) A/B test of planning-estimate velocity (tool group vs control); (3) time saved as a function of engagement, with lower-bound estimates per action; (4) chosen KPIs tied to changes you want; (5) impact on key initiatives (a migration done sooner); (6) developer survey inside a bounded tool budget. (→ lesson 47; lesson 51)
- Roles-eliminated was not seen in software teams, because the backlog is not supply-limited: with 20% more capacity, teams do more of the backlog, not fire 20%. (→ lesson 47; → NEW: capacity vs headcount)
- Generic metrics mislead: lines of code generated rewards aggressive output. Autocomplete needs acceptance rate, not raw shows. (→ lesson 51)
- Lower-bound value counts only what you can measure and misses tasks that otherwise would never be done. (→ lesson 47)
- Top-down mandates sometimes help adoption. Move from inline completion to online agents that still take feedback, before full automation. (→ lesson 47)
## Evidence and numbers
- A customer's A/B comparison: timelines "accelerated 20 to 30%" [~00:11:00] (customer claim, vendor-reported)
- Tool price about "$9 per month" against a developer hour valued around "$1200" (as spoken, likely a loose figure) [~00:15:00] (fact candidate, needs a source)
- Developer-tool budgets range "between 5 and 25%" in a newsletter survey [~00:19:00]
## Against the course
- Nuance: the course's call for measured evals can sound precise; this talk says org-level ROI cannot be measured precisely ("NP-hard" joke). Possible tension with any lesson claiming a single metric proves return.
## Usable material
- Non-code framing: the "bean business" (growers, sellers, the accountant). Lines-of-code lost sales is a small failure story (a metric rewarded the wrong behaviour).
- Prediction: "The tool saves 20% of time. Does the firm cut 20% of staff?" (Usually not; the backlog absorbs it.)
- Dated 2024, coding-assistant focused.
