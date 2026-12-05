# Lessons from Studying Every Memory System — Shlok Khemani, Independent
- id: 5ZGyKWjQDr0 · url: https://www.youtube.com/watch?v=5ZGyKWjQDr0 · date: 2026-09 (approx) · minutes: 19
- speaker / org: Shlok Khemani, independent (reverse-engineers consumer assistants' memory)
- substance: 4 (first-hand comparison of how major chat products store memory; scope is consumer personalisation)
- lessons: 16
## Gist
He traces three years of memory in two leading chat products. First a list of facts; then a running profile rewritten every few days; then a profile plus tools that search past chats. The two products converged on a visible, editable profile plus search tools, without a vector store. He draws four lessons and a complaint about missing context.
## Ideas the course can use
- Memory shapes seen in the wild: (1) fact list added to every chat; (2) running profile rewritten by a background job; (3) no profile, only tools that search old chats by topic or by time; (4) profile plus search tools. (→ 16)
- Fact list failures: the user carries the work of managing memories, and facts go stale ("is going to Bengaluru" stayed in context long after). (→ 16)
- A profile built from chats keeps a conflict: two trips being weighed became "has been to both". The product did not notice the conflict nor ask. He calls this a product gap, not a model limit. (→ 16, 31)
- Profile design is a compute trade-off: one product keeps a long (about 4,000 tokens) dense profile updated every few days; the other keeps a short (about 1,000 tokens) plain-sentence profile updated daily. Cost has two parts: to maintain it, and to carry it in every chat. (→ 16, 47)
- The rewrite loop (profile, chats, new facts, new profile) is continual learning outside the weights. (→ 16)
- Memory limited by what the system can see: a decision made in person, with traces only in email, was out of reach. (→ 16, 10)
- Memory is not outsourced by serious teams; every top consumer product builds it in house. (→ 16)
## Evidence and numbers
- Profile of "almost 4,000 tokens" in 16 sections for one product; "1,000 tokens" and 24-hour updates for the other [00:04:24, 00:08:31] (fact candidate, reverse-engineered, dated; ages fast).
- Timeline: fact list Feb 2024, running profile Apr 2025, other product Aug and Sep 2025 [00:01:54–00:07:44] (fact candidates; check against sources).
## Against the course
- Contradicts the idea that retrieval over a vector store is the default for memory: he says neither product does it. Lesson 16 should not imply that memory equals RAG.
- Scope: personalisation for consumers, not work agents; he states this.
## Usable material
- Diagnosis: assistant says the user visited a country they only considered. Fault is at write time: a summary job treated a comparison as a fact.
- Prediction: profile length versus update frequency; which costs more to serve, which to maintain?
- Non-code: a travel or HR assistant whose profile says "moving to Berlin" a year after the plan was dropped.
