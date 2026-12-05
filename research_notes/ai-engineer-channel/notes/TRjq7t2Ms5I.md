# Building Production-Ready RAG Applications
- id: TRjq7t2Ms5I · url: https://www.youtube.com/watch?v=TRjq7t2Ms5I · date: unknown (2023, early retrieval era) · minutes: 18
- speaker / org: Jerry Liu, LlamaIndex
- substance: 2
- lessons: 15
## Gist
A tour of the 2023 retrieval pipeline: load, chunk, embed, look up top K, answer. Liu lists why the plain version fails (low precision, low recall, stale data, lost in the middle) and a ladder of fixes: measure first, then basic fixes (chunk size, metadata filters), then retrieval tricks (retrieve small, return big), then agents, then fine-tuning. Much of the detail is about tuning an index, which later talks (including his own) say the agent now handles.
## Ideas the course can use
- Measure before you tune: you need a question set with known right answers, and you test retrieval and the final answer separately, so you know which part failed. (→ lesson 15, lesson 51)
- Order of fixes: cheap and boring first (chunk size, metadata filter, mixed search), costly and clever last (agents, fine-tuning). (→ lesson 15)
- Failure modes of an index: not all returned passages are relevant (low precision), the needed passage is not returned (low recall), old data, the model ignores the middle of a long context. (→ lesson 15)
- Metadata filter: a question about "risk factors in 2021" returns other years by meaning alone; adding a structured filter (year) fixes it. A cheap fix for the "exact thing" weakness in lesson 15. (→ lesson 15)
- Retrieve small, return big: match on a short piece, give the model the larger piece around it. (→ lesson 15)
- Treat each document as a tool (summarise, answer a fact) and retrieve among the tools. (→ lesson 15 step 7)
## Evidence and numbers
- "More retrieved tokens does not always equate to higher performance"; reranking sometimes "increases your error metrics" [00:07:30] (one workshop result; no numbers given)
- Fine-tuning a weaker model on data from a stronger one is "something we're exploring" [00:17:45] (no result given)
## Against the course
- Lesson 15 step 3 says retrieval "usually" finds the right text. This talk lists ways it does not and a fix for each; the lesson could say the index can be tuned, but the first tune is a test set.
- The talk assumes a fixed pipeline; his 2026 talk (RQi7x-navxU) says the agent now carries that complexity.
## Usable material
- Diagnosis: the answer cites a 2019 filing for a 2021 question; the first error is a missing year filter at the lookup.
- Prediction: add more retrieved passages: does quality go up? (answer: not always).
