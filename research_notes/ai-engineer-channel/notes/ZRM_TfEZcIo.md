# Turn 10,994 Notes Into Memory (workshop)
- id: ZRM_TfEZcIo · url: https://www.youtube.com/watch?v=ZRM_TfEZcIo · date: unknown · minutes: 40
- speaker / org: Paul Iusztin (Decoding AI) and Louis-Francois Bouchard (Towards AI)
- substance: 4
- lessons: 16, 15
## Gist
Two course authors turn their personal notes (thousands in note apps) into a research memory that agents use. The design is plain files, no vector database: raw sources kept unchanged, an index file with a summary of each source, and a wiki of pages the model writes (source summaries, concepts, entities, comparisons). The agent reads the index, then the short source page, then the derived pages, and opens the full raw source last. Each question the user asks leaves a trace in the wiki. Non-technical use is not shown, but the pattern is domain-free. Ends with a course pitch.
## Ideas the course can use
- Three layers: raw (never edited), index (one line of metadata and summary per source), wiki (model-written pages: summary per source, concepts, entities, comparisons, open questions). Read from the cheapest layer first and go down only when needed. Token-thrifty by structure alone. (→ lesson 15, lesson 16)
- Keep the human's own notes read-only; the model writes only in its own wiki. A write boundary. (→ lesson 16, lesson 24)
- A static research file goes stale and must be redone from scratch; a living wiki grows with each question and each new source. (→ lesson 16)
- Version history of a design (v1 flat file from hand-picked links, v2 aimed at own notes, v3 adds wiki) shows why each layer was added: each one fixed a stated limit of the one before. (→ lesson 51 idea of earned complexity)
- Deep research loop: an orchestrator makes questions, sub-agents search and summarise, results are merged short; three rounds of six queries gave 40-50 links, then rank and fully read only the top ones. (→ lesson 44, lesson 15)
- Depth setting (light, fast, deep) trades tokens and time (10 to 20 minutes) for coverage. (→ lesson 6)
- Choose the tool by the job: quick answer: ask a chat model. One-off change: a coding agent. Research that must stick and grow: build a store you own. (→ lesson 15, lesson 16)
- Own limits: hard to tell which sources are outdated or weak; needs source provenance and ranking; memory compaction "a big issue". (→ lesson 16, lesson 53)
- Non-code: writing videos, articles, courses, slides; the same loop for a book or a lesson plan. (→ module on non-code work)
## Evidence and numbers
- "Over 5,000 notes in Obsidian and another 5,000 in Readwise", about 250 new files per month [00:00:10] (anecdote, one person)
- v1 generated "35 lessons really quick" for a course [00:14:30] (anecdote)
- An index sample: "10 sources and 38 wiki pages" [00:20:06] (illustration)
## Against the course
- Lesson 15 says an index is a copy made at one moment and goes stale. This index is a plain file the model re-writes as it works, so stale can be managed by the agent. Compare lesson 15 step 4.
- Nothing contradicts lesson 16.
## Usable material
- Prediction: where does the agent look first for a question: raw source, source summary or index? (index).
- Explanation prompt: why keep the raw layer read-only?
- Diagnosis: the wiki states a claim from an outdated source; first error: no provenance or date on the page.
