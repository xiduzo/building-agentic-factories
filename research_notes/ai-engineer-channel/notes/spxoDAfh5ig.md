# Beyond RAG: Build a Relational Context Engine from Scratch — Peter Werry, Unblocked
- id: spxoDAfh5ig · url: https://www.youtube.com/watch?v=spxoDAfh5ig · date: unknown (2026) · minutes: 38 (workshop)
- speaker / org: Peter Werry, Unblocked (a context engine for engineering teams)
- substance: 4
- lessons: 15 (also 11, 52)
## Gist
Similarity search finds text that means the same, but many questions are about structure: author, state, date, relations. "PRs I merged last week" returns pull requests that talk about merging, maybe merged three years ago. Better: the model does not answer; it writes a database query, and ordinary code around it supplies the schema, maps names to ids, checks the query, and retries on error. Six stacked steps in a workshop.
## Ideas the course can use
- Two halves of retrieval: meaning search for content questions, structured query for who, when, state. Mixing them up gives a confident wrong answer. (→ lesson 15)
- Model writes the query, not the answer. Four supports: schema (sampled from about 300 documents when none is declared), identity resolution ("Peter" vs a different login name), validation, retry. (→ lesson 15)
- Give the model the current date or "last week" cannot be resolved; force a tool call so the output has a fixed shape. (→ lesson 15, 4)
- Validate generated queries with an allow list of operators and fields, deny by default; hide internal fields; add tenant filter in code, not through the model. Reason: a generated query can run code and is a prompt-injection point. "Procedural code, not LLM." (→ lesson 52, 20)
- Retry loop: feed the error back, up to a maximum number of tries. The retry exposed a second flaw: after banning pattern match it used exact match and found nothing; full text search was added. (→ lesson 31)
- Use meaning search as a jump-off point, then give the agent structured tools. (→ lesson 15)
- With many collections, keep short summaries per schema and load the right one by the question. (→ lesson 15, 11)
- Mine old review comments into distilled "best practice memories". (→ lesson 14, 16)
## Evidence and numbers
- Sample size of 300 documents for schema "through trial and iteration with customers... you missed the thing I was searching for" [00:34:00] (practitioner experience)
- Their production uses static schemas "to get the correctness absolutely nailed down"; the dynamic version is for exploration [00:33:30]
## Against the course
- none found. Mild nuance: lesson 15 may stress meaning search; this says it is half.
## Usable material
- DIAGNOSIS (first-hand): query "my merged PRs last week" returns a PR from three years ago that mentions merging. Fault: retrieval used meaning only; structure (author, merge state, date) ignored. Clue: the answer is on topic but wrong in time and author.
- DIAGNOSIS: "Peter's open PRs" returns nothing because the login name differs. Fault: identity mapping.
- Non-code: any records with owners and dates (tickets, invoices, campaigns).
- Prediction: "Which question needs structured query: 'why did we choose X' or 'tickets assigned to Ana in May'?"
