# When All Context Matters: Extended Cache Augmented Generation — Luis Romero-Sevilla, Orbis
- id: XovaGv4f39A · url: https://www.youtube.com/watch?v=XovaGv4f39A · date: unknown (not in meta) · minutes: 6
- speaker / org: Luis Romero-Sevilla, VP of AI, Orbis
- substance: 2 (short design walk-through for one niche case)
- lessons: 3
## Gist
For a set of documents that are all relevant to every question and are replaced often, he walks through three options. Plain retrieval fails because all documents matter, a knowledge graph costs too much to rebuild, and one big cached context degrades when too full. His answer is several cached contexts in parallel, each holding some documents, with a supervisor model questioning them.
## Ideas the course can use
- A decision tree of retrieval options by data shape: changes rarely vs often, all relevant vs few relevant. Shows there is "no one-solution-fits-all". (→ lesson 15, 3)
- Cache a large body of text once and reuse it for many questions (cache-augmented generation). (→ lesson 3)
- Overfilling one window degrades answers, so split across buckets. (→ lesson 2)
- Split documents in no particular order, balanced, not by topic: a supervisor given categories ignored categories that "seem irrelevant". (→ NEW: do not route by label when everything is linked)
- Supervisor asks each bucket follow-up questions, building understanding step by step. (→ orchestration lessons)
## Evidence and numbers
- "the supervisor tends to ignore domains that at first glance seem irrelevant" [00:04:24]
- Cache cost is high but "there are ways to reduce that cost by optimizing how long each cache lives" [00:05:14] (no figures given)
- No quantities, benchmarks or dates in the talk.
## Against the course
- none found. Claims of "faster than graph" and "more accurate than simple retrieval" have no evidence shown.
## Usable material
- Diagnosis idea: a supervisor never asks the bucket that held the key document because its label looked off-topic.
- Non-code: a set of live incident reports or price lists replaced every day.
- Prediction: "Documents change hourly and all matter. Which option do you pick: index, graph, or parallel caches?"
