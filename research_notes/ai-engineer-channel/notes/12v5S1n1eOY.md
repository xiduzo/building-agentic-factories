# Building an Agentic Platform — Ben Kus, CTO Box
- id: 12v5S1n1eOY · url: https://www.youtube.com/watch?v=12v5S1n1eOY · date: unknown (2025) · minutes: 19
- speaker / org: Ben Kus, CTO, Box
- substance: 4
- lessons: 10, 53 (also 39, 31, 15, 6)
## Gist
Box first got good results by sending a document and a field list to one model call. That broke on long documents, many fields, bad scans and other languages, and the model could not report its own accuracy. Rewriting the work as an agent with a fixed graph of steps (group fields, query, double-check with other tools and models, judge with feedback, retry) fixed it, and the same pattern then carried deep research over company files. Lesson: build the agentic structure early.
## Ideas the course can use
- Failure ladder of a single call: complex documents, bad scan text feeding the model wrong input, many fields losing attention ("here's a 100 page document and 100 fields... it loses track"), no trustworthy confidence number. (→ lesson 6, 31)
- Group related fields before asking (parties and their addresses must be answered together, otherwise three parties and two addresses). Break the task along dependencies, not size. (→ lesson 39)
- Double-check steps: re-read via page images instead of OCR text; three models from different vendors vote, two agree is a good sign; judge returns feedback ("keep trying"), not only pass or fail. (→ lesson 31, 35 if the course has verification)
- Agent here is "instructions, objectives, tools, memory" plus a directed graph; either the model plans or the team fixes the order because it knows what it wants. Mix of both. (→ lesson 39)
- Evolve by adding a node: sloppy output fixed by adding a final "summarise like this" step, not a redesign. (→ lesson 39)
- Split concerns: one team owns the agent graph, another the scale of a generic process (100 million documents a day). (→ lesson 46)
- Against fine-tuning: you must retrain on each new model version across several vendors; "usually the next version of the model gets better". They use prompts, cached prompts and agent structure. (→ lesson 4)
- Evals: standard set plus a "challenge set" of hard things few have asked yet, plus model-as-judge plus user feedback. (→ lesson 31)
## Evidence and numbers
- "More than 115,000 enterprise customers... two thirds of the Fortune 500" [00:00:50] (vendor claim)
- "90% of their data is unstructured, 10% in databases" [00:03:10] (claim, no source; fact candidate needing source)
- Over an exabyte, hundreds of billions of files [00:01:30]
## Against the course
- Lesson 6 / simple-first advice: speaker says build the agent architecture early "if it's plausible that AI could help". Mild tension with "start with the simplest thing". Also the despair moment was the pure-model version, not wasted work.
## Usable material
- DIAGNOSIS (first-hand): one-shot extraction worked in the demo, then failed on a 300-page lease with 300 fields. Fault: all fields asked in one pass, no check, no grouping. Clues: fields about parties and addresses disagree; scan with handwriting gives bad text.
- Non-code: extract key terms from contracts.
- Prediction: "Customers bring 10x longer documents. Which fix first: a bigger model or grouping and checking steps?"
