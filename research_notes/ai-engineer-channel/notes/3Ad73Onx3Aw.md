# Better Search Took This AI Agent From 36% to 98% Accuracy — Aamir Shakir, Mixedbread
- id: 3Ad73Onx3Aw · url: https://www.youtube.com/watch?v=3Ad73Onx3Aw · date: unknown (2026) · minutes: 16
- speaker / org: Aamir Shakir, co-founder, Mixedbread (search vendor)
- substance: 3
- lessons: 15
## Gist
Claim: an agent's quality is limited by access to your data, not by intelligence. The usual pipeline (convert files to text, cut into chunks, one vector per chunk, vector store, rerank) loses information at every step and degrades as the document set grows. Agents with weak search then query aggressively and burn tokens. His answer: embed whole pages as images with several vectors each, and let agents choose between plain search, grep and a multi-step search tool. Vendor case study: a hedge fund went from 36% to 98% answer accuracy.
## Ideas the course can use
- Each pipeline stage is lossy: transcription/OCR noise, chunk boundaries cutting tables and figures, one point per chunk. Errors compound; later stages cannot recover what earlier ones dropped. (→ lesson 15)
- Similar documents blur: a company's yearly reports from different years land at nearly the same point, so quality drops as the corpus grows, though it looks fine with tens or hundreds of documents. (→ lesson 15, NEW: retrieval that works in a demo and fails at scale)
- Grep on local files gives many hits with no ranking; the agent reads everything; cost per query reaches "10 or 20 dollars". PDFs are often not greppable (scans, images). (→ lesson 15)
- A weak search tool pushes the agent to query hard and spawn sub-agents, which fills context and raises cost; agent traffic multiplies this. (→ lesson 15, 16)
- Give the agent several search tools and let it choose by question difficulty: plain, keyword, multi-step. (→ lesson 15)
- Citations: keep page position so a human can trace an answer back. (→ lesson 53)
- "Unbundling of intelligence and data": swap models freely, but data access is the bottleneck. (→ lesson 15)
## Evidence and numbers
- "Answer accuracy... 36%... moved to 98%" at a hedge fund with over a billion documents, graded by human experts [00:15:00] (single vendor case; fact candidate, treat as marketing)
- "LLM spend going down by 3x" [00:15:40] (vendor claim)
- "27 years" from keyword ranking (1994) to first better text embeddings (2022) [00:09:00] (speaker's history)
- Their multi-step search model "as good as" a frontier agent "while being 40 times faster and cheaper" [00:13:20] (vendor claim; unverified)
## Against the course
- Course lesson 15 may treat chunk and embed as the normal retrieval path; this argues it degrades at scale. Single-source and from a seller of a rival approach.
## Usable material
- DIAGNOSIS (second-hand, anonymous): analyst asks why a chip uses one kind of memory; agent greps, gets many hits, reads them all, answer wrong or very costly. Fault: retrieval step (no ranking), not the model. Clue: token cost per query very high.
- Prediction: "Corpus grows from 100 to 1,000,000 near-identical reports. What happens to vector search precision?"
- Caveat: live demo failed on slow network; results shown were pre-recorded claims.
