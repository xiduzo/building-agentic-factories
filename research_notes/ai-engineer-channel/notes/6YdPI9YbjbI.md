# How to build world-class AI products — Sarah Sachs (AI lead @ Notion) & Carlos Esteban (Braintrust)
- id: 6YdPI9YbjbI · url: https://www.youtube.com/watch?v=6YdPI9YbjbI · date: unknown (2025) · minutes: 104
- speaker / org: Sarah Sachs (Notion AI lead); Carlos Esteban and a colleague (Braintrust, vendor workshop)
- substance: 4 (first 28 minutes only; the rest is a product workshop)
- lessons: 51, 31
## Gist
Sachs describes how Notion evaluates AI features at scale: "10% of our time prompting and 90% looking at evals". Data specialists curate small datasets, write per-case judge rules, and run all evals with one click when a new model appears, so new models ship in under a day. She is frank about weak spots: uncalibrated scores and judges that drift from their task.
## Ideas the course can use
- Time split: about 10% prompting, 90% evals and usage review. Evals and prompts are the real IP, not the strings. (→ lesson 51)
- Data specialists (a mix of PM, analyst, annotator) sit closest to the data; in a small team the PM or engineer does it. Start with 10 hand-made, well-structured rows; "dummy data in the wrong structure is a real pain". (→ lesson 51)
- Write scoring functions only after looking at the data for a long time; prefer product-specific scorers over off-the-shelf ones; use deterministic checks where possible (every Jira query must contain "Jira"; output language must follow the rule). (→ lesson 51)
- Two judge styles: one generic prompt for the whole set ("is it concise?") vs one prompt per case describing the expected rules (language, bullets, cite page A). The per-case style survives a changing index and stays current. (→ lesson 51)
- Failure story on judges: a judge written to check markdown formatting stopped catching language switches, because it was trusted to catch everything. "Very few people actually investigate the losses." Two fixes: narrow tasks (formatting judge, language judge) or a small set and commit to reading the losses. (→ lesson 51)
- One-click re-run of all evals when a new small model appears, to decide which high-frequency prompts can move to it. Hundreds of prompts, each with an owner and a fallback config for provider outages (some features cost 12 times more on the fallback). (→ lesson 51; lesson 47; → NEW: fallback plan per prompt)
- Retrieval freshness: the index changes, so a past test answer goes stale. Freeze the retrieved results and test the rest; test retrieval separately; drop samples whose answer is no longer in the index. (→ lesson 51)
- Thumbs-down logs give the user request, not the old output; old failures can be replayed on today's system. Thumbs-up is inconsistent and barely used. (→ lesson 51)
- Failures summarised by a second model into themes for the engineer. (→ lesson 51)
- Evals run ad hoc, not in CI, because they take long. (→ lesson 51)
## Evidence and numbers
- "60% of Notion enterprise users aren't speaking English" [~00:16:00] (fact candidate)
- "over 100 million users" [~00:03:16] (fact candidate)
- Workshop view: matrix of eval score vs your own judgement; if they disagree, decide whether to fix the eval or the app [00:34:44]
## Against the course
- Admits judge scores are "not very well calibrated" and uses a threshold on a scale, against the advice (other talks in this batch) of binary, human-aligned judges. Honest practice vs best practice.
## Usable material
- DIAGNOSIS: judge checks formatting, passes, but answers switch language. First wrong part: the judge scope.
- DIAGNOSIS: a test about "next offsite" fails because the index moved on. First wrong part: the stale reference, not the agent.
- Prediction: "A new cheap model arrives. What do you run first?" All evals per prompt.
- Non-code: workplace search in several languages.
