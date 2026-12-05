# Beyond RAG: A Relational Context Engine That Cuts Token Burn — Unblocked
- id: ORVh4GivEU0 · url: https://www.youtube.com/watch?v=ORVh4GivEU0 · date: 2026-11 (approx) · minutes: 19
- speaker / org: Peter Werry, Unblocked
- substance: 3 (vendor pitch, but the "other half of retrieval" and the safe-query steps are general)
- lessons: 15
## Gist
Retrieval has two halves. Semantic search answers "what is this about"; it cannot answer "which PRs did I merge last week". That needs a structured query built from plain language. The talk builds that query step by step. The hard part is the scaffolding around the model, not the query itself.
## Ideas the course can use
- Retrieval has two halves: semantic (content questions) and structured (filters, counts, time, "who"). A vector index cannot do the second. (→ 15)
- Five scaffolding steps around a generated query: discover the schema, map identities (a name in chat is not the same name in the code host), give the model the date and the asking user, validate the query as untrusted, feed errors back for a bounded retry. (→ 15)
- "Mostly deterministic work needs no model": schema discovery and identity matching work with plain procedures; a model only breaks ties. (→ 15, → NEW: use the cheap, deterministic part first)
- The generated query is untrusted output: block dangerous operators, hide tenant fields from the model and inject them behind the scenes. (→ 18)
- Self-correction is only a loop with a maximum retry count, fed by the validator's error. (→ 18)
- Context bundle: one task-specific pack with links back to sources gives the agent "jump off points" instead of a crawl. (→ 15, 46)
## Evidence and numbers
- With the context engine one planning task cost "a dollar 29" and took about 1.5 minutes; without, "up to 2.60 and 3 minutes" [00:03:05–00:04:08] (one demo, vendor; weak fact for cost of blind exploration).
- A drop in issues found by a code review product was traced to a switch of model version [00:04:08] (anecdote).
## Against the course
- Lesson 15 as outlined is search, retrieval and lazy tools. If it only covers semantic search, this adds the structured half. Not a contradiction.
## Usable material
- Diagnosis: question "open PRs by Rashene" returns nothing, because the name in the tracker differs from the name in the code host. First wrong step: identity not mapped, not the search.
- Diagnosis: a regex-style title search returns zero results because the validator limited the query to exact match.
- Non-code: "Which invoices did finance approve last quarter?" is a filter, not a similarity search.
- Prediction: for each of three questions, pick semantic or structured retrieval.
