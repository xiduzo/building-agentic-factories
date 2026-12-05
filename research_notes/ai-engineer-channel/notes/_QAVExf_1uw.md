# Demand-Driven Context: A Methodology for Coherent Knowledge Bases Through Agent Failure
- id: _QAVExf_1uw · url: https://www.youtube.com/watch?v=_QAVExf_1uw · date: n/a (not in meta) · minutes: 68 (workshop)
- speaker / org: Raj Navakoti, staff software engineer, IKEA (delivery and services domain)
- substance: 4
- lessons: 12, 16, 11, 15, 25
## Gist
Enterprise knowledge is a monolith: part outdated, part unreliable, part duplicated, and most of it tribal (never written down). Plugging in many retrieval connections does not fix it. His method flips the order: give the agent a real work item, let it fail, and let the failure list what is missing. A human fills the gaps, the agent writes them up as small context blocks, and the next item starts from a better base. He compares it to test-first development.
## Ideas the course can use
- Pull, not push: onboard an agent like a new hire. Give a short orientation, then a work item; the questions it asks are the map of what is missing. Nobody can list in advance what is undocumented. (→ lesson 12, → lesson 25, → NEW: build the knowledge base from failures)
- Three colours per ticket: things the model already knows, things you must teach (skills), things only the company knows. The agent copes with the first two and fails on the third. (→ lesson 11, → lesson 13)
- The knowledge base is a monolith; break it into small context blocks, as a legacy system is broken into services. About 80% of use comes from 20% of the content; keep that 20% as ready blocks and link the rest. (→ lesson 11, → lesson 15)
- Probes: write a quick test per past incident ("is this documented, is it stale, is it missing?"), run it, list the gaps, rank them by how many incidents hit them. A Kanban board of missing knowledge. (→ lesson 31, → lesson 11)
- The agent as knowledge manager, not only a consumer: it asks, records, flags stale and duplicate documents. (→ lesson 16, → lesson 12)
- Store the base in a repository so many people and agents can add to it with review, conflicts and permissions. (→ lesson 12)
- Failure: when code and the wiki both describe a system, the agent gets two sources of truth. A ranking rule is needed. (→ lesson 11)
- Failure: he built 10 to 20 retrieval connections; the output was "accurate 10, 20, 30%" of the time, so he did the data entry for the agent. Nobody ran evals on the connection output. (→ lesson 10, → lesson 31)
- Questioner's worry: an agent that keeps asking can overload the experts; and the scanner assumes people filled tickets well. (→ lesson 48)
## Evidence and numbers
- "88% of all companies use AI, but they only see 6% of value creation" [00:05:13] (cited as a consulting survey; no source in the talk; weak)
- Typical enterprise knowledge: 20% outdated, 20% unreliable, 10% duplicated, 40% tribal [00:10:32] (his own picture, not data; he also cites "40% factual accuracy" from retrieval over documents [00:07:35])
- "14 incidents": confidence rose from about 1.4 to 4.4 on a five-point scale [00:24:11] (single demo; not evidence)
- One domain was about "96K tokens", so it fits a large window without retrieval [00:50:43] (his measurement, one setting)
- Admits: not used at scale; mixed result when code and docs are combined.
## Against the course
- Lesson 15 leans on retrieval; he says if the base is a monolith, no number of retrievers helps and that a whole small domain fits in the window. Lesson 12 and 16 could say: the instruction file is grown from failures, not written first.
## Usable material
- Diagnosis: an agent solves an incident and gets it wrong. The cause is a rule only one person knew. Find the step where the gap should have been surfaced.
- Prediction: given a ticket with three kinds of needed knowledge, which part will the agent fail on?
- Non-code: a campaign agent fails on "which claims legal always rejects"; a human answers; the answer becomes a block.
- Explanation prompt: why is a list of failures a better guide to what to document than a documentation project?
