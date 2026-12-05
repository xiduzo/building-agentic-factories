# How Codeium Breaks Through the Ceiling for Retrieval
- id: DuZXbinJ4Uc · url: https://www.youtube.com/watch?v=DuZXbinJ4Uc · date: unknown (2024) · minutes: 20
- speaker / org: Kevin Hou, product engineering lead, Codeium
- substance: 3
- lessons: 15
## Gist
Hou says index lookups by meaning hit a ceiling: the best embedding models all score within about 5 points of each other, and the usual test (find one needle) does not match code work, which needs many right files at once. His team built a test from real commits (message in English, list of changed files as the answer) and scored "recall at 50". Their fix: spend much more compute, by running a model over every candidate item in parallel and asking if it is relevant. It is a product pitch with a vertical-integration claim (own models and hardware).
## Ideas the course can use
- Test what the real work needs: one needle in a haystack is the wrong test when a task needs five right files. Build a test from past finished work (a change message with the files it touched). (→ lesson 15, lesson 51)
- Three ways to give a model much context, each with a cost: long context (slow and costly), fine-tuning (one model per customer), index (cheap, but a fixed-size summary cannot hold every question). (→ lesson 15, lesson 2)
- Rerank by reasoning: after a cheap first pass, a model reads each candidate and answers yes or no; costly, but fine-grained. Spend per item, not per store. (→ lesson 15, lesson 6)
- Rank with context of the person: open files, recent commits, current ticket. (→ lesson 15, lesson 12)
- Iteration cycle: start from product data and a local test, ship to a small share of users, read thumbs up and down, repeat. (→ lesson 51, lesson 52)
## Evidence and numbers
- "36 seconds to ingest 325k tokens" for one long-context model; a small repository is over 1 million tokens [00:03:20] (2024; ages fast; fact candidate only with source and date)
- "Most enterprises have over a billion tokens of code" [00:03:50] (claim)
- Top embedding models "within plus or minus 5" of each other on a standard benchmark [00:05:30]
- Compute claim: "one 100th of the cost" of rivals via own hardware [00:12:00] (vendor claim; do not use)
## Against the course
- Lesson 15 says nothing on the ceiling of index lookup. This is a vendor view from 2024; later talks in the batch (Turbopuffer, Braintrust) say agent search and indexes both stay.
## Usable material
- Explanation prompt: why does a test with one right answer mislead when the task needs many?
- Prediction: add a model pass that reads each candidate; what rises, what rises more? (quality up, cost up).
