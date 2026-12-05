# RAG in 2025: State of the Art and the Road Forward — Tengyu Ma, MongoDB (acq. Voyage AI)
- id: W_CYk2ogcDI · url: https://www.youtube.com/watch?v=W_CYk2ogcDI · date: unknown (2025) · minutes: 19
- speaker / org: Tengyu Ma, Voyage AI (acquired by MongoDB); Stanford lecturer
- substance: 3
- lessons: 15
## Gist
Three ways to give a model your own data: put it all in context, tune the model, or retrieve what is relevant per question. He argues retrieval stays, by analogy to a library: you do not re-read every book or rewire your brain for each question. He lists the levers: better embedding models, hybrid keyword plus vector search with a reranker, query rewriting and splitting, adding titles and context to chunks, domain models, and he predicts that trick layers shrink as models improve.
## Ideas the course can use
- Library analogy: long context = scan the whole library per question; tuning = memorise and rewire; retrieval = fetch relevant chapters. Tuning hurts at forgetting (which part to unlearn?) and access control (who may read which book). (→ lesson 15, 52)
- Long context is costly per question: giving 100k tokens each time adds up; and long input can lose the middle. Smaller units cut cost and sharpen focus. (→ lesson 15, 11)
- Levers: hybrid search plus reranker; query expansion and splitting into sub-queries; document enrichment (add title, date, author, summary to each chunk because chunking removes global facts). (→ lesson 15)
- Compressed vectors: keeping the first part of a vector or lowering precision cuts storage with small loss. (→ lesson 15, light)
- Screenshots as input: embed a page, table, slide or video frames as images, skipping fragile parsing. (→ lesson 15)
- Predicts: fewer "tricks" (parsing, chunking, graph tricks, recursive search) as the model layer improves, as happened with language models from the first big model to now. (→ lesson 15)
## Evidence and numbers
- "Average about 80% accuracy over about 100 datasets, so about 20% headroom"; some sets 90 to 95%, others 20 to 30% [00:06:00] (vendor benchmark, no source)
- Storage cut "10x without losing much; 100x costs 5 to 10%" [00:07:15] (vendor claim; ages fast)
- Longest embedding context "32k" [00:17:00] (ages fast; review date)
## Against the course
- Mixedbread (3Ad73Onx3Aw) and others argue chunk-embed-rerank degrades at scale; this speaker says the same stack improves with better models. Disagreement on whether the "tricks" last.
- Contradicts talks that bet on long context: he says it is "not cost-efficient in the long run".
## Usable material
- Prediction: "A question needs one fact in a 500-page manual. Cost of long context vs retrieval?"
- Non-code: library analogy fits a campaign archive or legal files.
- Vendor talk; no failure story.
