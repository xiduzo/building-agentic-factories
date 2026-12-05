# RAG Evaluation Is Broken! Here's Why (And How to Fix It) - Yuval Belfer and Niv Granot
- id: Ywl4LsvHKzU · url: https://www.youtube.com/watch?v=Ywl4LsvHKzU · date: 2025-12 (approx) · minutes: 10
- speaker / org: Yuval Belfer and Niv Granot, AI21 Labs
- substance: 4 (a clean argument that standard retrieval does not fit a whole class of questions)
- lessons: 15, 51
## Gist
Most retrieval benchmarks ask local questions whose answer sits in one chunk, so teams optimise for that and are surprised when real users struggle. Real questions are often aggregate ones (count, max, "all of"), which top-k chunk retrieval cannot answer. Their fix for such corpora: turn the documents into a table once, at intake, and answer with a database query.
## Ideas the course can use
- Benchmark loop: build for a flawed test, celebrate the score, meet real data, fail, build a new test with the same flaw. Test sets must look like real questions. (→ 51)
- Local versus aggregate questions: "which team won most often", "in how many years did X exceed Y", "all companies that..." need counting over the whole set. Top-k cannot know whether chunk 11 holds one more. (→ 15)
- Move compute to intake: cluster the documents, infer a schema per cluster, fill it per document, load to a database; at question time pick the schema and write a query. (→ 15)
- Hard parts they name: normalisation (does "West Germany" count as "Germany"? is a host a single value or a list?), the schema choice, ambiguity (a question about something outside the corpus: the model "tries to please the user"). (→ 15, 18)
- Not a universal fix: not every corpus is table-shaped. (→ 15)
- Test whole systems, not retrieval-only or generation-only: chunking and parsing also fail. (→ 51)
## Evidence and numbers
- On a 22-document corpus of football tournament pages, two common retrieval pipelines answered "5% and 11%" of aggregate questions correctly [00:05:32] (one small test, by the vendor; fact candidate for aggregate-question failure, weak).
## Against the course
- None found. It adds a limit to "retrieve then read": for aggregate questions, retrieving more chunks does not help.
## Usable material
- Diagnosis: a report agent is asked "in how many years did revenue exceed 100 billion" and answers from the first ten pages; figure marks the step where retrieval returned only a few chunks of many. First wrong step: the question type needs a count, not a read.
- Prediction: sort five questions into "one chunk answers it" and "needs counting".
- Non-code: HR policies, grant files, case notes: "how many cases of type X last year".
