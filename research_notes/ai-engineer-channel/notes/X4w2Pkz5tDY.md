# Grep or Embeddings? Agentic Search Over Company Documents
- id: X4w2Pkz5tDY · url: https://www.youtube.com/watch?v=X4w2Pkz5tDY · date: unknown · minutes: 23
- speaker / org: George He, head of engineering, LlamaIndex
- substance: 4
- lessons: 15
## Gist
He says a coding agent can skip an index because code is small, text, structured, local and leaves breadcrumbs (imports, tests). Company documents are none of these: mixed PDFs, slides and scans, no folder structure to grep, permissions, scale. The choice depends on scale and on how much you will curate. His answer: do not pick; give the agent a set of tools (find the area by hybrid search, list files, filter by metadata, grep inside a file, read a page with its image) and let it mix them.
## Ideas the course can use
- Why code is easy to search: concise, text already, semi-structured, local, leaves breadcrumbs, has a natural hierarchy. Company data lacks all of it. (→ lesson 15, lesson 10)
- Scale rule of thumb: for 100 to 1,000 files the agent can walk the files; for thousands or millions you need a rough compass first. (→ lesson 15 step 8)
- Why an index was dropped in a coding tool: hard to keep in sync as code changes. For company data, sync is harder still (permissions, metadata, format). Freshness and permissions are the production costs of an index. (→ lesson 15 step 4, lesson 56)
- Search finds the area (a compass); look-up tools dig inside; reading gives grounding. A search tool then a read tool replace a local copy: the agent works on remote files without loading them. (→ lesson 15)
- Sub-agents do not remove cost: each needs the full context and adds tokens and delay. (→ lesson 44, lesson 6)
- Hybrid (word match plus meaning, merged) beats either alone; rerank the top hits with a model. (→ lesson 15)
- Store a page image next to each text piece so the agent can look at a chart or table. (→ lesson 15, → NEW: read the page as an image)
- Multi-tenant permissions: filter by who may see what at the store, not after. (→ lesson 56)
- Parse quality: if tables lose their layout, the model pays for it later. (→ lesson 15)
## Evidence and numbers
- Demo: 135 files from one company's financial reports; agent builds a five-year cash-flow table from several files [00:17:47] (illustration, not a result)
- Context windows grew from 100k to 200k to "1 million" tokens, but paying to push tokens through is costly [00:06:30] (do not state as fact; ages)
## Against the course
- Lesson 15 step 5 says agentic search "reads the store as it is now" so nothing goes stale. He notes searching a company store is blocked by missing structure, permissions and format. Add a caveat that code is the easy case.
- Differs from fZH97QHHYjY, which says word match is enough for agents; he adds meaning-based search as compass.
## Usable material
- Prediction: 200 files vs 2 million files: same search way? (no).
- Diagnosis: the table in the answer has shifted columns; first error: the page was parsed to plain text, losing layout.
- Non-code: insurance, finance and healthcare documents; schematic PDFs.
