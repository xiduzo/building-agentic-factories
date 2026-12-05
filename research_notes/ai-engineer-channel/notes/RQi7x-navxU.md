# Building the Document Context Layer for AI Agents
- id: RQi7x-navxU · url: https://www.youtube.com/watch?v=RQi7x-navxU · date: unknown · minutes: 21
- speaker / org: Jerry Liu, co-founder and CEO, LlamaIndex
- substance: 3
- lessons: 15, 10
## Gist
Liu says retrieval has moved from a fixed chunk-embed-top-K pipeline into the agent: the agent thinks of search terms and loops, even over basic tools. The hard part left is turning documents (PDF, Word, slides) into text an agent can read, because a PDF stores drawn glyphs, not structure. He argues for a hybrid of fast rule-based parsing and slower vision-model reading. Part of the talk is a product pitch.
## Ideas the course can use
- The retrieval pipeline of 2023 had fixed steps; today the agent chooses the search term and repeats. Basic tools plus a smart loop beat clever top-K tricks. (→ lesson 15)
- Before the agent can search a document, a step must turn it into readable text. A PDF is "designed for printing": text as separate marks with positions, tables as drawn lines, no reading order. Non-code work (contracts, reports, invoices) hits this first. (→ lesson 15, → NEW: make the store readable before you search it)
- Fast pass then slow pass: scan every document with a cheap parser, call a costly vision reader only for pages with tables or charts. (→ lesson 15, lesson 6)
- Three regimes for reading documents: high accuracy (regulated work, pay more per page), low cost (index a million documents, the agent can dive deeper later), low latency (live upload). Match the choice to the cost of an error. (→ lesson 6, lesson 22)
- Extraction output should carry a citation back to the source and a confidence score, so the system can flag uncertain values before they enter a database. (→ lesson 27)
- Repeatable work (invoice processing, claims) gets a fixed workflow, not a general agent. (→ lesson 44)
- Direction: define a goal and a scoring rubric, not the task steps. (→ lesson 3)
## Evidence and numbers
- "Over 10 trillion plus pages of human native knowledge locked up within PDFs, PowerPoints, Word documents" [00:06:24] (vendor claim; weak fact candidate)
- A benchmark of "2,000 human-verified pages" across about 50 models [00:13:30] (vendor benchmark)
- Vision-only reading "can hallucinate on text-only pages. It costs a ton of money" [00:10:38]
## Against the course
- Lesson 15 treats the store as readable text. This talk says that for documents it is often not; the reading step has its own cost and error. Add a sentence or a step.
## Usable material
- Prediction: a table in a PDF, what does a plain text reader return? (answer: loose text with no rows).
- Diagnosis: a refund total is wrong; the first error is the table read, not the model.
- Non-code example: invoices, KYC and claims with confidence flag and human check.
