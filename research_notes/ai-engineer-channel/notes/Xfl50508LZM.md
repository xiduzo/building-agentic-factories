# Ship Real Agents: Hands-On Evals for Agentic Applications — Laurie Voss, Arize
- id: Xfl50508LZM · url: https://www.youtube.com/watch?v=Xfl50508LZM · date: unknown (not in meta) · minutes: 124
- speaker / org: Laurie Voss, head of developer experience, Arize (co-founder of npm)
- substance: 4
- lessons: 31, 51 (also 27, 30, 6)
## Gist
A two-hour workshop that teaches evals as tests of an agent's run records. The order is: read your records and name what went wrong before you write any check; then code checks, judge checks and a check of the judge against human labels; then sets of cases and experiments. Agents make this harder because failures cascade.
## Ideas the course can use
- Plain words: evals are tests; traces are logs of what the AI did; a span is one step; a rubric is a set of rules. (→ lesson 31, vocabulary)
- The vibes problem: you test a few queries, ship, and it fails on odd inputs, mostly on users with other vocabulary than yours. (→ lesson 31)
- Why evals: fixing tone can start hallucinations; any prompt change shifts everything; a model upgrade changes behavior and needs a regression run. (→ lesson 51)
- Three kinds of check, used together: code checks (cheap, exact, brittle), judge checks (meaning, but costly and can be wrong), humans (best, do not scale; used to build a golden set). (→ lesson 30, 31)
- Cascading failure in an agent chain: asked for a report on a car firm, the research step picks the 19th-century inventor of the same name; the investment case is built on that and nobody notices. (→ lesson 31, → NEW diagnosis)
- Do not over-prescribe: checks that demand a fixed tool order break when a better model finds a shorter path. Check outcomes, and the steps that matter. (→ lesson 51)
- Capability check (a hill to climb) turns into a regression check at 100 percent. (→ lesson 51)
- Read the records before writing checks; define success first ("thorough" is not a criterion; "gives a buy or sell call, forward-looking" is). (→ lesson 27, 31)
- Check the judge: treat it as a classifier and compare it with human labels; humans disagree with each other too. (→ lesson 30)
- Pairwise comparison works better than a 1-10 score. (→ lesson 27)
- Impact order of fixes: data quality first, then prompt, then model choice, then settings like temperature. (→ lesson 24, 51)
- Ship blockers versus nice-to-haves among checks. (→ lesson 49)
## Evidence and numbers
- Example sample math: 3% failure on 200 cases means a range of 0.6 to 5.4%; at 400 cases 1.3 to 4.7% [01:40:00 approx] (worked example; fact candidate: small samples hide the true rate).
- "12 to 20 examples gets you directional signal"; "200 to 400" for shipping decisions [01:42:00 approx] (his rule of thumb).
- Inter-rater agreement "as low as 0.2 or 0.3"; a judge at 0.4 is doing well [01:30:00 approx] (his claim, no source).
- "about 50% of the time" human annotators err from fatigue [00:12:36] (loose claim; do not use).
## Against the course
- none found. Check that lesson 31 includes "read first, then count" and sample-size honesty; lesson 51 may add the outcome-over-steps rule.
## Usable material
- DIAGNOSIS: wrong-company report; find the step (entity resolution at research) where the work first went wrong.
- Prediction: "Failure rate is 3% on 200 cases and the goal is under 5%. Ship?"
- Explanation prompt: why would a strict step-order check punish a better agent?
- Non-code: auditors who read ten files before writing the audit checklist.
