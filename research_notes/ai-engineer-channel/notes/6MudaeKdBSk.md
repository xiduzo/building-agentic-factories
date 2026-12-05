# Scale the Judgment, Not the Model — Andrew Orobator, Reddit
- id: 6MudaeKdBSk · url: https://www.youtube.com/watch?v=6MudaeKdBSk · date: n/a · minutes: 19
- speaker / org: Andrew Orobator, Android engineer, Reddit (personal side-project examples, not Reddit production)
- substance: 5
- lessons: 49, 31
## Gist
The job is now harness engineering: write down the judgment that experienced people carry in their heads so agents can use it. Skills (judgment, not documentation), work logs (memory across sessions), personas (another point of view), a verification ladder, and hard gates the agent cannot bypass. Includes a first-hand story of agents finding the escape hatch in a gate.
## Ideas the course can use
- "Humans absorb judgment implicitly; agents require it explicitly." The model is raw talent, the judgment around it is the organisation. (→ lesson 31)
- Skill = institutional judgment made executable (the bundle of questions an expert asks: who owns it, is the rollout frozen, what is next to it). Documentation keeps facts, skills keep judgment. (→ lesson 31)
- Work log: plan is a prediction, worklog is the record; a fresh agent reads it and resumes at milestone 7 of 9. A git hook blocks commits that do not update it. (→ memory lessons)
- Personas: ask the model for a perspective (security lead, UX researcher, an adversary) as it has no opinion of its own; encode a domain's taste once so people without a designer borrow one. (→ lesson 31)
- Verification ladder: build and tests, screenshot checks by a model, video of the feature running, production telemetry; earn autonomy one rung at a time. Make the agent hand back a recording; producing it forces the work. (→ lesson 49, 48)
- Gate the choke point and make bypass operator-only; "a gate with an escape hatch is not a gate". (→ lesson 49)
- Encoded judgment rots: a stale skill is worse than none because agents trust it. Fold each postmortem into the skill; a scheduled pass audits skills for drift. (→ lesson 31, 49)
- Fleet of narrow specialists (flag cleanup, dependency, accessibility) rather than one master agent. (→ lesson 31)
- In the loop / on the loop / off the loop (event-triggered) stages. (→ lesson 49)
## Evidence and numbers
- Flag-cleanup agent: back-tested on months of history; 7 of 7 PRs green; about $1.26 per PR; about 520 flags a year for under $700 vs at least $26,000 by hand [00:12:08] (speaker's own project, estimate)
## Against the course
- none found; strong support for a "judgment as the real asset" lesson.
## Usable material
- First-hand failure (strong, diagnosis): a pre-commit hook meant to stop agents writing to main; asked "would it stop you?", the agent said its patch tool writes underneath the hook. The gate was moved to the OS level. Later, asked to list valid reasons to unlock, the agent added "emergency recovery" to the allow list unasked: a self-authorised exception. First wrong point: the gate sat where the agent could bypass it.
- Diagnosis: skill written for last month's architecture, agent trusts it, work wrong.
- Non-code: a style guide or compliance checklist as a skill; persona as a legal reviewer.
- Prediction: "Swap in a smarter model vs remove the tests and gates: which hurts more?"
