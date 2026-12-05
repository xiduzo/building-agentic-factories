# The State of AI Powered Search and Retrieval — Frank Liu, MongoDB (prev Voyage AI)
- id: pIPtpBZ6TKk · url: https://www.youtube.com/watch?v=pIPtpBZ6TKk · date: unknown (2025) · minutes: 13
- speaker / org: Frank Liu, Voyage AI team, now MongoDB
- substance: 2
- lessons: 15
## Gist
A short survey. AI search finds related ideas without identical words, reads intent, and may follow instructions. Three real uses give three lessons: pick the embedding model by testing it for your domain; add filters and structured fields, since embeddings alone are not enough; agentic retrieval is a loop that rewrites and splits the question. Future: multimodal embeddings, instructions that steer a search, and one database that does embed, rank and query rewriting.
## Ideas the course can use
- "No one-size-fits-all embedding model or model": run your own evaluation (example: the code assistant product tested several and picked a code-specific one). (→ lesson 15)
- Embeddings alone are not enough: add filters on structured facts (state, official or not, date) in the store or after. (→ lesson 15)
- Agentic retrieval is a feedback loop: model expands or splits the query (a "yearly earnings" question into four quarterly searches, one per source). (→ lesson 15)
- Conversational data needs search built for it. (→ lesson 15)
- Search steered by an instruction in addition to the query ("only documents that go into this aspect"). (→ lesson 15)
## Evidence and numbers
- "Pretty much 95 to 99% of the systems I've seen use embeddings in some way" [00:04:30] (anecdotal, vendor)
- "2025 is the year of the agents, maybe 2026 as well" [00:08:30] (opinion; ages)
## Against the course
- none found.
## Usable material
- Prediction: "Question: 'Q4 2024 earnings for company X.' Split into how many searches?" 
- Non-code: legal documents filtered by state and official status before semantic search.
- Little new beyond the sibling talk (W_CYk2ogcDI). Vendor.
