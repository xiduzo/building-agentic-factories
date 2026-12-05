# The RAG Stack We Landed On After 37 Fails — Jonathan Fernandes
- id: 2CXn-CByNoo · url: https://www.youtube.com/watch?v=2CXn-CByNoo · date: unknown (2025) · minutes: 19
- speaker / org: Jonathan Fernandez, independent AI engineer (works with financial institutions)
- substance: 2
- lessons: 15
## Gist
A tool list and a walk-through in a notebook. He names his preferred parts (framework, embedding model, vector store, language model, tracing, reranker, evaluation) for prototype and for on-premise production. He then shows a bare retrieval answer to "where can I get help in London" for a rail operator, and how swapping the model and adding a reranker fixes it. The "37 fails" are never told as stories.
## Ideas the course can use
- Naive pipeline: embed query, find similar chunks, give both to model. Its first answer was off-topic (a taxi answer for a station question). Better answers came from changing the embedding model, model, then adding a reranker that re-scores the top few. (→ lesson 15)
- Two kinds of scorer: a fast one that embeds query and document separately (good for scanning many) and a slow, accurate one that reads the pair together (good for the few already found). Use the first to find, the second to sort. (→ lesson 15)
- Check which source documents an answer used ("source nodes"); here the answer came from two unrelated pages. (→ lesson 31, 53)
- Trace each stage and its time; test on many questions with an evaluation framework, not one. (→ lesson 31, 15)
- Query clean-up step before retrieval, e.g. remove personal data. (→ lesson 52)
- Regulated clients need all data and processing on their own machines, so use open models in containers. (→ lesson 52)
## Evidence and numbers
- 32 documents in the demo knowledge base [00:06:45]; no accuracy figures given.
## Against the course
- none found.
## Usable material
- Failure illustration (first-hand, small): question "I'm at the station, where can I get help in London?" returned wheelchair taxi info because "help in London" matched taxi pages. Fault at retrieval (wrong chunk ranked first); the model answered faithfully from the wrong source. Clue: the cited sources. Good for a diagnosis step: the model is blameless.
- Prediction: "Which change helps most for a wrong-source answer: bigger model or re-sorting the retrieved pages?"
- Low evidence; tool preferences date fast.
