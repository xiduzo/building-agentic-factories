# Benchmarking semantic code retrieval on Claude Code — Kuba Rogut, Turbopuffer
- id: zKk7sDMGDEQ · url: https://www.youtube.com/watch?v=zKk7sDMGDEQ · date: 2026-06 (approx) · minutes: 16
- speaker / org: Kuba Rogut, Turbopuffer (search database vendor)
- substance: 4 (a method that scores the search path, not only the result; honest mixed outcome)
- lessons: 15
## Gist
He added a semantic code search tool to a coding agent and ran 50 tasks against a labelled set that lists which files, lines and symbols the agent should have read. Scoring the path shows that out of the box the agent wastes one file read in three. Limiting reads to small windows cuts that to one in five. Adding semantic search cuts it to one in eight. Neither search style wins everywhere.
## Ideas the course can use
- Score the process, not only the outcome: did the agent look at the right files, lines, symbols? Precision (share of reads that were needed) and recall (share of needed files found) are separate things. (→ 15, 51)
- Two search styles find different things: meaning search finds related files that share no words; keyword search wins when an exact name is found in the first call or when tracing imports. Per task, each wins some. (→ 15)
- Cache the compute: exploring by grep repeats the same work in every session and every agent. An index pays once up front, then each agent reuses it. (→ 15, 47)
- An agent tool it was not trained on is used badly: an added search tool is "a cool tool you should probably use sometimes", and the model cannot judge when. A tool built into the model's training does better. (→ 15, 7)
- Inline comments and documentation help meaning search a lot; messy code with no comments helps less. (→ 46)
- Grep stops at text: no grep for video, audio, image or a big shared knowledge base. (→ 15)
## Evidence and numbers
- "one in every three file reads is actually just a completely wasted file" by default; one in five with windowed reads; one in eight with semantic search [00:06:27] (fact candidate: default exploration waste).
- File precision 65% baseline up to 87% with windowed reads plus semantic search [00:06:27].
- 50 tasks; reads capped at 50 lines [00:05:40].
- Claim from the vendor of an editor: 24% relative gain in answer accuracy with a built-in semantic tool; 2.6% more code kept in large codebases in an online test [00:01:04] (second hand).
- File recall was highest for the default agent, since it reads everything [00:07:30].
## Against the course
- Nuances the idea that better search is a plain win: recall did not improve, precision did. Also the speaker's own earlier note that a leading coding agent dropped semantic search for plain grep as simpler.
## Usable material
- Diagnosis: an agent reads 12 files to change 3. Figure marks the step where it opened whole large files. Fault is read policy, not the model.
- Prediction: add a semantic tool to an agent that was never trained on it. Does precision, recall, or both rise?
- Non-code: a research agent reading whole reports to find one table.
