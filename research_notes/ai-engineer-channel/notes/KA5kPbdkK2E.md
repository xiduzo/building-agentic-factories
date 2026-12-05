# How Lovable self-improves every hour - Benjamin Verbeek, Lovable
- id: KA5kPbdkK2E · url: https://www.youtube.com/watch?v=KA5kPbdkK2E · date: unknown (not in meta) · minutes: 19
- speaker / org: Benjamin Verbeek (transcript says "van Beek"), member of technical staff, Lovable
- substance: 5
- lessons: 58, 51, 50, 45
## Gist
Two self-improvement loops for an app-building agent used by non-coders. Loop one: a judge finds sessions where the user was stuck and later got unstuck, turns the fix into a knowledge entry, tests it, and injects it into later sessions. Loop two: the agent gets a "vent" tool to report tool and platform faults straight to the makers, and another agent dedupes the reports and opens fixes that people review. The best part for a course: the injected knowledge is tested against a control group that gets nothing.

## Ideas the course can use
- Define "stuck" in observable signals: asked for the same thing twice, complained, failed explicitly, gave up. Then a judge flags sessions. Split into solvable-with-better-prompting, trivial to add, and hard (weeks of work). Act first on the first two. (→ lesson 58, 51)
- High-signal sample: the session where "stuck" turned false without the user giving up. Ask: what should have been given at the start to jump to the answer? (→ lesson 58)
- Cluster before you write the rule, so the entry is general and not "if you get this exact prompt do this exact thing". (→ lesson 45, 58)
- Test each knowledge entry: an outside reviewer agent (sometimes a human) replays the examples; in live use a small sample gets a blank injection as control; compare projects with and without. More success, show more; less, show less. "I cannot emphasize enough how important this step is." (→ lesson 50, 51, 58; → NEW: holdout for your own improvements)
- Knowledge goes stale on each new model release or feature change, so entries must be thrown away, not only added; stale context hurts ("context rot"). (→ lesson 45, 57)
- The vent tool: the agent sits on rich context the user lacks, so ask it, with a prompt to report only when really frustrated; forcing feedback after every turn gives low signal and overfits to noise. (→ lesson 53, 58)
- Spikes in vent events flagged real platform incidents, so agent complaints act as a monitor. (→ lesson 53)
- Review stays human: devs review and often merge the automatic fix; he gets phone review requests. A cheap in-line model beats a costly outside reviewer reading all context. (→ lesson 49, 58)
- Success metric: share of users who finish and deploy a project. (→ lesson 47, 51)

## Evidence and numbers
- "over 200,000 projects per day" [00:03:37] (vendor figure, check source and date)
- "number of messages with fixing... or people being stuck is dropping significantly" and more people deploy [00:11:13] (early data, no figures)
- "20 complaints about this in the first hour" of a new copy tool [00:15:49] (anecdote)
- Models at the top of an internal ranking all use the knowledge entries [00:11:46] (no numbers)

## Against the course
- Lesson 58 ("what is unproven"): this talk is the best evidence found so far that a self-improvement loop can be measured (control group), but results are shown only as a trend. Say "measurable", not "proven".
- Lesson 49: automatic fixes merged to production with a quick human look; consequence gating is not discussed.

## Usable material
- Diagnosis: copy tool fails on file names; fix for "space" done; reports continue; fault: non-breaking space missed. Good "first place the work went wrong" story.
- Diagnosis: agent says "I fixed it" while the site got worse; the first wrong step is claiming success with no check.
- Prediction: inject help in all sessions or hold out 5%? what do you learn?
- Non-code analogue: a support team's saved-reply library with holdout and expiry.
