# Stop Chunking Like It's 2022
- id: r9OwPx_HoV0 · url: https://www.youtube.com/watch?v=r9OwPx_HoV0 · date: unknown · minutes: 16
- speaker / org: Yuval Belfer, AI21 Labs
- substance: 4
- lessons: 15
## Gist
Belfer says agentic search did not kill the index; it demoted it to plumbing, and search alone still costs too much on a large, badly ordered store. The weak point of an index is the chunk size picked on day one. No size is best: a focused question wants small pieces and a broad question wants large ones. His fix is to index the same data at several chunk sizes, search all copies, and merge the rankings by vote.
## Ideas the course can use
- Chunking is lossy compression: pieces too big blur meaning, pieces too small lose the big picture. No right size exists, because the best size depends on the question. (→ lesson 15 step 3)
- The index is made before the questions are known; the lookup knows the question but cannot change the pieces. An information problem at both ends. (→ lesson 15 step 4)
- Several views of one store, merged by vote (reciprocal rank fusion): robust when you do not know what will be asked. Same idea as asking several reviewers. (→ lesson 15, → NEW: many cheap views, then merge)
- Agentic search has its own limit: if files are not ordered for the question ("which team won most World Cups" needs a pass over every folder), the agent must open all of them. Store layout is part of the design. (→ lesson 15 step 6)
- Agentic search "costs a lot of money" at scale. (→ lesson 15 step 6)
## Evidence and numbers
- "The gap ... between the orange line and all the blue lines ... something like 20 to 40%" between a best-per-question chunk size and any fixed size [00:08:30] (fact candidate: potential, from an oracle experiment, not a real system)
- Multi-scale index gives "20, 30, 40% even" better recall on four datasets; 10 to 40% on another benchmark [00:14:30] (vendor research; fact candidate with source blog)
- Cost: extra memory for each copy; latency little, since lookups run in parallel [00:15:30]
- Tested at six chunk sizes (50 to 2,000 tokens) [00:06:10]
## Against the course
- Lesson 15 says an index "usually" finds the text and lists stale and exact-name misses. It does not name chunk size. Add: the pieces were cut before the question existed.
- Contradicts the "RAG is dead" view that other talks of the batch push; he says it is infrastructure.
## Usable material
- Lever: chunk size against two questions (a narrow one, a broad one); best size moves. Goal: find a size that serves both (none does).
- Prediction: "Which team won most World Cups?" with one folder per year: which way is cheapest, agent search or an index? 
- Non-code: contracts split per clause vs per page.
