# Building AI Agents that actually automate Knowledge Work — Jerry Liu, LlamaIndex
- id: jVGCulhBRZI · url: https://www.youtube.com/watch?v=jVGCulhBRZI · date: unknown (meta has none) · minutes: 18
- speaker / org: Jerry Liu, co-founder and CEO, LlamaIndex (document-processing vendor)
- substance: 3
- lessons: 42, 56
## Gist
Knowledge work is mostly reading and writing documents (PDFs, slides, spreadsheets). Two kinds of agent do it: assistants (chat, open loop, a human guides each step) and automation agents (batch, constrained flow, human review at the end). Both depend on a toolbox over documents, and that depends on good parsing first: bad parsing makes any model fail.
## Ideas the course can use
- Assistant vs automation agent. Assistant: chat input, unconstrained loop, human in the loop at every step. Automation: batch input, constrained control flow, background run, review in a batch at the end, structured output into downstream systems. (→ lesson 42; → lesson 36)
- Constraint follows autonomy: the more end-to-end you want it, the more fixed the flow must be so it does not go off the rails. (→ lesson 36)
- Automation agents as the back end, assistants as the front end: the batch agent structures the data and provides the tools; the chat agent uses them. (→ lesson 42)
- Retrieval alone is not enough: a document toolbox adds file lookup, manipulation and structured queries beside semantic search. (→ tools lessons)
- Garbage in: connectors, permissions and metadata, then parsing of tables and charts, then indexing. If a document is parsed wrong, the best model still fails. (→ lesson 56; → NEW: input quality as a stage)
- Non-code worked cases: financial due diligence, invoice reconciliation, contract review, data-sheet intake with rules and a database, human review at the end. (→ lesson 56; → lesson 42)
## Evidence and numbers
- Spreadsheet agent: a model with a code tool gets "70 75% accuracy"; their tool "95%", above a "human baseline of 90%" on a private synthetic set [~00:08:00] (fact candidate: vendor benchmark, not independent)
- "90% of enterprise data lives within the form of documents" [~00:01:00] (claim, no source given; do not use without one)
- Data-sheet intake "transforms weeks of ... technical writer work" [~00:15:00] (anecdote)
## Against the course
- None found. Pitch with a vendor benchmark.
## Usable material
- Non-code factory example for lesson 56: invoice reconciliation with a human batch review step.
- Prediction: "Run a contract review in the background: chat loop or fixed flow?"
- Diagnosis: answers are wrong on a spreadsheet with gaps; first wrong step is the parsing, not the model.
