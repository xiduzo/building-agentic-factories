# Catch the Bugs Your Code Review Misses - Killian Carlsen-Phelan & Taylor Luttrell-Williams, Sonar
- id: wP3P89YB9fA · url: https://www.youtube.com/watch?v=wP3P89YB9fA · date: unknown (not in meta) · minutes: 38
- speaker / org: Killian Carlsen-Phelan and Taylor Luttrell-Williams, Sonar (vendor workshop for a verification agent)
- substance: 3
- lessons: 30, 48 (also 26, 49)
## Gist
A hands-on product workshop with three sample pull requests. Main general points: review is a bottleneck, agents ignore a team's rules unless told, a static check cannot infer intent, and a reviewer that sees the whole code base finds faults that are not in the diff. Much of the rest is setup steps for the tool.
## Ideas the course can use
- A fault outside the diff: a "transfer ticket" change passed its tests, but the old cancel flow could void a ticket after it was given away. A reviewer that sees only the diff cannot see it. (→ lesson 30, → NEW diagnosis)
- Business rules that live in heads or wikis ("every price shown is the all-in price") are not code errors; give the reviewer a folder of context files and rules that fire when certain files change. (→ lesson 25, 30)
- Static analysis finds known classes of fault across files; it cannot judge intent against a ticket. Two layers that cover different ground. (→ lesson 26, 30)
- Two changes can each pass alone and still break together; check in-flight changes against each other. (→ lesson 30, 40 style conflict)
- Levels of automation per repository: suggest, apply fixes, auto-merge when checks pass. (→ lesson 49)
- Reviewer false positives cost tokens and risk unneeded fixes. (→ lesson 30)
## Evidence and numbers
- None that are general. Product claims only (14-day trial, features). No fact candidates.
## Against the course
- Pitches an auto-merge when CI passes; lesson 49 gates by consequence, so show this as a risk-based choice, not a default.
## Usable material
- Diagnosis: green tests, new "transfer ticket" feature; find the part where the work first went wrong (the cancel rule that predates the change).
- Diagnosis: a $3.50 fee added although the company shows only all-in prices; the fault is a rule, not code.
- Non-code analogue: a promo email that is correct but breaks a pricing promise.
