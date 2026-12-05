# RAG Needs a Map: Using GraphRAG to Retrieve Connected Context (workshop)
- id: LJ2a9nX3vlo · url: https://www.youtube.com/watch?v=LJ2a9nX3vlo · date: unknown · minutes: 52
- speaker / org: Nyah Macklin, senior developer advocate, Neo4j (vendor workshop)
- substance: 2
- lessons: 15
## Gist
A beginner workshop. Plain retrieval returns pieces of text found by closeness. A knowledge graph stores things and the links between them, so an agent can hop from one thing to the next and show the path. Macklin says use a graph when a question needs several hops, aggregation across documents, or an audit trail, and use both graph and vector search, not one. Most of the session is a hands-on build with the vendor's tools (extract entities and links with a model, build the graph, create an agent), which I read only in part.
## Ideas the course can use
- Pieces of text found by closeness do not say how they relate. Links between things give a route the agent can follow and a record of the route. (→ lesson 15)
- When a plain index is enough: a question a search engine could answer. When a map helps: three or more hops, source-code questions, supply-chain questions, anything that joins data across documents. (→ lesson 15, → NEW: when a map beats an index)
- Explainability: you can show the hops that led to an answer; matters in regulated work (finance, medicine, law). (→ lesson 53, lesson 27)
- Build a map from text: cut the text, ask a model for entities and links in a fixed format, check the output, store. A model does the extraction and a program stores it. (→ lesson 15)
- Use both: the map does not replace the index. (→ lesson 15 step 8)
## Evidence and numbers
- None measured. Claims such as "richer context, improved accuracy, explainability" are stated without data.
## Against the course
- Lesson 15 offers three ways (eager, index, search) and has no map. KhRjivBSwiw (Typedef) and cSz7aL2nl2U (Merge) also describe a map. Three talks in this batch suggest a fourth way, but none gives a comparison with numbers.
## Usable material
- Prediction: "Which suppliers are affected if part X is late?" Which way finds it: index of passages or map of links? 
- Non-code: supply chain, regulated finance, legal precedent links.
