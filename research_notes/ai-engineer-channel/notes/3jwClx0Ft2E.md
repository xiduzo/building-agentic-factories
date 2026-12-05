# Your Evals Are Meaningless (And Here's How to Fix Them)
- id: 3jwClx0Ft2E · url: https://www.youtube.com/watch?v=3jwClx0Ft2E · date: unknown (2025) · minutes: 19
- speaker / org: HoneyHive co-founder (name not given in the transcript)
- substance: 4
- lessons: 51, 31
## Gist
An eval has three parts: the agent, a dataset, evaluators. Two things quietly make it meaningless: criteria drift (the judge's idea of good no longer matches the user's) and dataset drift (the test set stops matching real use). The fix is to keep judge and dataset aligned: experts grade the judge, production failures flow into the test set, and agreement is tracked as a number.
## Ideas the course can use
- Eval = agent (or any part) + dataset (inputs and ideal outputs, written by domain experts, covering edge cases) + evaluators (experts, code, model judges). None of these is static. (→ lesson 51)
- Criteria drift: built-in judge criteria are generic. Example: an e-commerce recommender whose judge checked keyword relevance, looked fine in tests, and failed users in production. Also the judge model itself changed under an unpinned version and graded the same case differently. (→ lesson 51; → NEW: pin the judge)
- Dataset drift: beautiful handwritten cases fail to represent messy, multi-part, context-heavy real questions. Metric stays green. Marathon-on-a-treadmill image. (→ lesson 51)
- Fix: (1) experts critique the judge and add their critiques as few-shot examples; (2) test bank is living, with underperforming production queries flowing in; (3) track alignment (F1 for binary, correlation for scales) over time. Prefer binary scores. Start with about 20 examples in a spreadsheet. "Just read your logs." (→ lesson 51)
- Judge prompts "aren't sacred texts"; build a console so experts can iterate on them. (→ lesson 51)
## Evidence and numbers
- Model judge vs human raters: "8 to 10 hours" down to "under an hour" for a thousand cases; "several hundred" dollars vs "$3 to $120"; "over 80% consistency with human judgments", compared to similar human-human agreement [~00:05:00] (speaker's claims, no source named; fact candidates need sources)
## Against the course
- Cautions against treating model judges as drop-in; check lessons that present a judge score as ground truth.
## Usable material
- DIAGNOSIS: all evals green, users complain. First wrong part: the judge criterion (keyword match) not the agent.
- DIAGNOSIS: a judge gives different grades to the same case after a silent model update (unpinned version).
- Prediction: "Production queries are messier than test queries. What happens to green scores?"
- Non-code: recommendations for shoppers.
