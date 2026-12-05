# Navigating RAG Optimization with an Evaluation Driven Compass: Atita Arora and Deanna Emery
- id: DId2KP8Ykz4 · url: https://www.youtube.com/watch?v=DId2KP8Ykz4 · date: 2024-12 (approx) · minutes: 18
- speaker / org: Atita Arora (Qdrant, a vector database), Deanna Emery (Quotient AI, an evaluation vendor)
- substance: 3 (a worked loop of experiments; shows how to read metrics, with two vendors involved)
- lessons: 15, 51
## Gist
Retrieval pipelines have many dials and it is hard to know which one to turn. They show ten experiments on one question-answering system, each judged on a small set of metrics, and read the worst examples by hand to choose the next change. The aim was fewer made-up answers; the score moved from 0.76 to just under 0.85.
## Ideas the course can use
- Choose what to optimise first. Here: no wrong claims (faithfulness), over helpfulness. (→ 51)
- Read metrics as a pair: "context relevance" (is the needed fact in what came back) and "chunk relevance" (how much of what came back is useful). Bigger chunks raised the first and lowered the second, and faithfulness dropped. (→ 51, 15)
- Method: run one change per experiment, look at the metric table, then read the two worst data points, form a hypothesis, repeat. The aggregate hid a large variance; the cause showed in the rows. (→ 31, 51)
- Failure seen in the rows: the search over-indexed on frequent words in the query and returned many documents repeating those terms. A reranker fixed one row; the other needed hybrid search (words plus meaning) because the corpus had special jargon. (→ 15)
- Changing the language model alone improved all metrics in one experiment; changing the embedding model did not. (→ 15)
- Warning: expanding the retrieval window adds noise. Keep the evaluation set current; do not over-engineer without a set of chosen metrics. (→ 51)
## Evidence and numbers
- Faithfulness from 0.76 to "just under 0.85" over ten experiments, with no prompt change [00:16:25] (one demo on one documentation set).
- "Relevancy is an unsolved problem" — 17 years in the field [00:03:18] (opinion).
## Against the course
- None found. The talk lists the usual advice (chunk size, rerank, hybrid) as levers; its useful point is the order: measure, read worst rows, then change.
## Usable material
- Lever idea: chunk size and retrieval count dials; show the two relevance scores moving in opposite directions.
- Diagnosis: answers cite wrong passages; first wrong step: the retrieved set was full of documents that repeated the query's common words.
- Explanation prompt: why can a higher "needed fact is present" score come with more made-up answers?
