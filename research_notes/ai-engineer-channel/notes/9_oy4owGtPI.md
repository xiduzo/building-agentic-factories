# Agent Memory Is Solved. Agent Learning Isn't. — Karthik Ranganathan, Yugabyte
- id: 9_oy4owGtPI · url: https://www.youtube.com/watch?v=9_oy4owGtPI · date: 2026-11 (approx) · minutes: 20
- speaker / org: Karthik Ranganathan (CEO, a database company) and a colleague who ran the demo
- substance: 4 (a first-hand failure story with numbers, then a pitch)
- lessons: 16, 31
## Gist
Memory works for one agent. Learning needs a group of agents and people to share context, and what gets shared today is only the output file, not the reasoning, the dead ends or the failed attempts. His company failed for almost a year to ship four internal and customer agents, and traced it to a data problem. He argues for private context that is promoted to shared context only after review, with a trail back to the source.
## Ideas the course can use
- What a hand-off loses: when agent A gives agent B only the output (a document), the reasoning and dead ends are lost, so B re-derives them and burns tokens. Like a new hire who proposes the ideas that were already rejected. (→ 16, 14)
- Five false fixes: more memory is not learning; shared state is not shared knowledge; "RAG everything" gives garbage; fine-tuning does not persist lessons at scale; a bigger window "rots". (→ 16)
- Private space, then supervised promotion to a shared space, like code review; every item has provenance (which source, person, conversation). (→ 16, 53)
- Human promotion choices are labelled examples of what is worth keeping. (→ 16, 31)
- A shared incident note stops ten agents each calling the same dead server and each wasting tokens. (→ 16, 40)
## Evidence and numbers
- Four agents (two internal, two for customers), "almost a year" without shipping anything that worked [00:01:36] (first-hand failure).
- Their retrieval pipeline built from "the best components" scored 14% faithfulness on one public benchmark, 20% on another, 57% context precision; tuning one variable at a time went to 65, 74, 82; chunk volume fell from over 7,000 to about 1,000 [00:06:34] (own tests; fact candidate only with caution).
- "No human in the loop equals really bad results": a back end with no interface to see what agents did [00:06:00].
## Against the course
- Against "shared notes between agents" as a solved idea: a shared markdown file moves output, not reasoning. Check lesson 16 and the multi-agent lessons for a plain shared-file hand-off.
- Mildly against "bigger context is a fix": states it fails expensively.
## Usable material
- Diagnosis (first-hand): four agents did not ship for a year; they kept swapping retrieval parts. First wrong step: no traces of what was retrieved, so each change was a guess. Fix: change one variable at a time with traces.
- Diagnosis: a second agent redoes work a first agent already tried because only the final file was passed.
- Non-code: a sales and a marketing agent that both re-research the same account; a new hire who re-opens decisions.
- Explanation prompt: why is sharing a file different from sharing knowledge?
