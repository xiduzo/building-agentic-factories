# RAG is dead, right??
- id: UM6sFg_jdlE · url: https://www.youtube.com/watch?v=UM6sFg_jdlE · date: unknown · minutes: 11
- speaker / org: Kuba Rogut, deployed engineer, Turbopuffer (search database)
- substance: 3
- lessons: 15
## Gist
Rogut argues "RAG is dead" mixes up two things. Retrieval is not only search by meaning: it also covers word match, grep, filters. Agentic search is not only grep: it is giving the agent tools to look step by step. His view: serious systems use both, because an index is "cached compute". An agent that greps pays again, in every session, to learn the same codebase; an index pays once. Evidence comes from a customer (a code editor) and is vendor-sourced.
## Ideas the course can use
- Index as cached compute: the cost of understanding a store is paid once up front in an index, or again in every session by agent search. Which is cheaper depends on how many times the same question comes back and how often the store changes. (→ lesson 15, lesson 6)
- Share the index across a team: most people on a team open the same code, so copy what is the same and re-index only what changed. (→ lesson 15)
- Retrieval "is no longer a simple one-time call"; it is iterative, with several tools used as needed. (→ lesson 15 step 8)
- Not every query gains from the search tool, so a small average gain can hide a large gain on some queries. Measure by query type. (→ lesson 51)
- "You don't need a trillion at once, you need the right million": the aim is staged narrowing, not a bigger window. (→ lesson 15, lesson 2)
## Evidence and numbers
- Semantic search tool lifted answer accuracy by "12 and a half or 13 and a half percent" on average across models on the vendor's own internal benchmark, about 24% for its own model [00:05:00] (customer claim; fact candidate only with source)
- Online test: about 2.6% more code retained in large codebases, 2.2% fewer dissatisfied requests [00:05:20] (customer claim)
- "Early iterations of [a CLI coding agent] did use RAG in their local vector DB but ... it just didn't really work out" (said via a tweet) [00:05:50]
- One grep-and-read sub-step: about 6,000 tokens [00:07:00]
## Against the course
- Lesson 15 step 8 pairs an index with "a large store that changes seldom" and search with "changes every day". This talk shows a team that indexes a changing codebase anyway, by re-indexing only changed files. Nuance: index staleness can be managed.
- Conflicts with T3SS931wU0I (same accuracy, search cheaper) and the claim in other talks that grep is enough; evidence on both sides is from a vendor with a stake.
## Usable material
- Prediction: ten people ask the same question about the same store on ten days. Which way costs less, search each time or one index? 
- Lever: number of repeated questions; the break-even moves from search to index.
