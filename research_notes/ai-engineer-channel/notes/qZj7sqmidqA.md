# From Vibes to Production: Evaluating and Shipping AI Agents That Work 101 — Laurie Voss, Arize AI
- id: qZj7sqmidqA · url: https://www.youtube.com/watch?v=qZj7sqmidqA · date: unknown (not in meta) · minutes: 111
- speaker / org: Laurie Voss, Arize AI (tool-specific workshop; the ideas are general)
- substance: 5
- lessons: 27, 51
## Gist
A two-hour walk through the whole eval loop on a small research-and-report agent: trace, read the runs, name failure types, write cheap code checks, add judges, test the judges against human labels, save failures as a case set, change the prompt, and re-run the same cases. "Traces tell you what happened. Evals tell you whether it was any good."
## Ideas the course can use
- Read the runs before you write any check. Note each failure in plain words (open coding), then group them by root cause (axial coding). Root cause picks the fix: bad search = retrieval, wrong conclusion = reasoning, invented number = hallucination, unasked action = scope. (→ lesson 31)
- Rank fixes by frequency times severity, not by count alone. (→ lesson 31)
- Swiss cheese: code check, judge, human review each miss different things; stack them. (→ lesson 51)
- Cascading failure: asked for Tesla (car maker), the agent researched an 18th-century inventor and wrote a polished report. Every step was valid; only reading input and output shows it. (→ lesson 26, 31)
- Grade what the agent produced, not the path. A fixed path punishes valid creativity: a benchmark agent upgraded an economy ticket to first class to reschedule it, and "failed" a test it had in fact solved. (→ lesson 27)
- A judge without the agent's sources fails everything: a correctness judge gave 0 of 13 because it judged live facts from old knowledge. A faithfulness judge given the collected sources found about half unfaithful. Ask the right question. (→ lesson 27)
- Capability evals (expected to fail, a hill) become regression evals (expected to pass). Guardrails block shipping; north-star metrics only trend. (→ lesson 51)
- Rubric rules: specific observable criteria taken from your error analysis; yes/no; reason before verdict; examples of good and bad; one judge per dimension ("god evaluator" cannot be calibrated). (→ lesson 27)
- Judge is a classifier: check it against expert labels, split labels into tune and hold-out sets, read disagreements to find rule ambiguity. Prefer recall. A judge that disagrees sometimes may be handling an ambiguous task; one that disagrees always is the alarm. (→ lesson 27, NEW: "test the judge")
- Domain people (product, support, QA) define "good"; they can label without code. (→ lesson 51)
- Close the loop with a coding agent, but give it the requirements and tell it to find themes, or it will chase single traces or cheat the evals. Compare before and after on the same cases. (→ lesson 51)
- Fix order: data quality, then prompts, then model, last settings like temperature. (→ lesson 51)
## Evidence and numbers
- "Human annotators miss up to 50% of defects due to fatigue." [00:13:24] (fact candidate; source needed)
- Correctness judge zero of 13; faithfulness "unfaithful seven and faithful six" [01:04:25] (fact candidate: one demo, not a general rate)
- "200 to 400" examples for a shipping decision; 12-20 for a direction [01:40:01]
- Human agreement between two experts "as low as 0.2 or 0.3" [about 01:27:00] (weak, exact figure unclear in the transcript)
- Sample 1% to 10% of live traffic for judges to save cost.
## Against the course
- none found. Lesson 51's "evals for your factory" can use the capability/regression and guardrail/north-star split.
## Usable material
- Diagnosis: three of 13 reports claim "saved to disk" where no disk exists; the output looks fine, the work is missing.
- Diagnosis: report on the wrong company; first wrong step is the search, not the writing.
- Diagnosis: loop of endless searches that never ends.
- Explanation prompt: why does "a good response is helpful and accurate" fail as a criterion? Write two observable ones.
- Lever: number of labelled cases vs width of the margin of error (quadruple cases to halve the error).
