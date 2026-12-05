# 1,000 Claude Agents Formalized Fermat's Last Theorem — Lance Martin, Anthropic
- id: wrfbI5eyLAI · url: https://www.youtube.com/watch?v=wrfbI5eyLAI · date: unknown · minutes: 18
- speaker / org: Lance Martin, Anthropic
- substance: 5
- lessons: 41, 37, 40, 16, 32
## Gist
Two stories. First: a thousand agents (one lead, 999 helpers) formalized a long proof with only two shared tools, a code repository and a database, and no domain-specific harness or human steering; the lead built its own coordination tables. Second: memory. Stronger models write less and better notes, and a separate "dreaming" pass that rereads notes can fix wrong or messy memory.
## Ideas the course can use
- Minimal shared primitives for a large team: each agent has its own sandbox with limited network, and can reach only a code repository and a database. Real-time monitoring of every tool call plus offline review of all runs every 10 minutes. (→ lesson 37, 40, 22)
- The lead agent made its own coordination tables five minutes in (announce, assign roles, notes, landed work); nobody told it to. Agents are now able to build the primitives they need. (→ lesson 40, 35)
- Earlier version: a dozen agents needed a purpose-built harness and researcher help; the later one did without. (→ lesson 24, every harness part is a guess)
- Memory has a paradox: agents write notes greedily during a session, but memory must be coherent and non-redundant afterwards. Remedy: a daily layer (notes while working) and a consolidation layer (reflect later). (→ lesson 16, 33)
- A poisoned memory (a wrong landmark note) trapped the agent in a loop; the reflect pass fixed it and the run went on. Without it the run regressed. (→ lesson 16, 31; strong diagnosis)
- Weaker models write indiscriminately (huge folder of irrelevant notes) and do not know when to read; stronger ones write fewer, verified, strategic notes. Salience is a skill that improves with the model. (→ lesson 16, 13)
- A model-built wiki over a document set answered more questions as more reflect-time compute was spent; wiki plus search beat search alone. Reflect pass also filled gaps (placeholder pages, missing index). (→ lesson 15, 16)
## Evidence and numbers
- "Ran for around 30 hours" [00:04:46]; "60 statements in this proof" [00:05:30]; a proof that stood "around 350 years" and took its author "seven years" [00:00:12] (fact candidates for lesson 32/41; vendor report).
- Thousand agents, one lead, 999 helpers; first attempt with "about a dozen" agents [00:01:43].
- Wiki test: 25 questions; search alone "53%", wiki improves with more reflect compute [00:15:37] (vendor benchmark, anonymised company data; weak).
- Benchmark: 40 database questions, fresh session between each, notes folder allowed; the smaller model gained little from memory [00:09:28].
- Cost of the thousand-agent run is not stated.
## Against the course
- Lesson 38 (single writer) and lesson 41 (paying for parallelism): here a thousand writers share a repository and succeed, though on a decomposable proof checked by a formal verifier. Lesson 24 says every harness part is a guess: supported. Beware: the pass or fail check (formal proof) is unusually strong; lesson 26/27 should note this makes it a best case.
## Usable material
- Diagnosis: a wrong note enters memory; the agent repeats the same mistake each session; first wrong point is the note, not the action.
- Prediction: "give a thousand agents only a repository and a table; what do they build first?"
- Non-code: a research team's shared notebook vs a tidy index rebuilt weekly.
