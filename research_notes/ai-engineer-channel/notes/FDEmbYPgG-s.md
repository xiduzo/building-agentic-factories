# Retrieval Augmented Generation in the Wild — Anton Troynikov, Chroma
- id: FDEmbYPgG-s · url: https://www.youtube.com/watch?v=FDEmbYPgG-s · date: unknown (about late 2023, mentions a future developer day) · minutes: 12
- speaker / org: Anton Troynikov, co-founder, Chroma
- substance: 3
- lessons: 15 (also 16)
## Gist
The basic retrieve-and-stuff loop is only the start. Stronger applications need a memory that takes human feedback, updates itself as the agent acts, and can judge whether a retrieved result is relevant at all. He lists open questions with no settled answers: which embedding model, how to chunk, how to know a result is relevant. His advice: test on your own data and add feedback.
## Ideas the course can use
- Open loop vs closed loop: simple retrieval is open; improvement needs human feedback on relevance and self-updating memory from the agent's own experience. (→ lesson 15, 16)
- Distractors: "retrieve all relevant and no irrelevant"; irrelevant material in context makes the whole application "fall off a cliff". (→ lesson 11, 15)
- Always returns something: with a corpus of bird pages, a question about fish still returns five nearest "birds". The system cannot tell "nothing relevant" without a relevance check. Great for a diagnosis: wrong answer is built from the best of poor matches. (→ lesson 15, NEW: retrieval that cannot say "nothing found")
- Public benchmarks saturate; build your own test from your own queries, with relevance feedback. (→ lesson 31, 15)
- Which embedding model is best "only way to find out is to test on your data". (→ lesson 15)
- Chunking choices decide what the model can see at all; ideas: cut where the model's prediction surprise jumps, or where embeddings of a sliding window change sharply, or follow document structure. (→ lesson 15)
- Skills learned and stored in retrieval memory so an agent recalls them in the same situation (a game-playing agent). (→ lesson 16, 13)
## Evidence and numbers
- "Distractors in the model context cause performance to fall off a cliff... supported by empirical research" [00:05:20] (no source named)
- Claim: models trained alike learn similar spaces up to a linear transform, so choice may matter less [00:08:00] (research claim; unnamed)
## Against the course
- none found. Oldest talk in the batch, so "no answers yet" may be dated.
## Usable material
- DIAGNOSIS (illustrative, speaker's example): corpus is only bird pages; user asks about fish; top five bird pages are stuffed into context; model answers from them. Fault: retrieval returns nearest neighbours with no relevance threshold. Clue: sources all irrelevant to the question.
- Prediction: "A search always returns five results. What does the model do when none fit?"
- Explanation prompt: why can adding more retrieved text make answers worse?
