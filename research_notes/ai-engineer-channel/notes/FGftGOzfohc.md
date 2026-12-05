# Build a Research Agent with Claude Managed Agents (Part 2 of 4) — Anthropic
- id: FGftGOzfohc · url: https://www.youtube.com/watch?v=FGftGOzfohc · date: unknown (not in meta) · minutes: 36
- speaker / org: Gabe Semak and Priyanka, Anthropic (workshop, with audience Q&A)
- substance: 3
- lessons: 5, 34
## Gist
A hands-on workshop on a hosted agent service. It builds a financial research desk: an agent with a skill, sub-agents, a shared memory store, and an "outcome" that gives the agent a rubric and has a grader sub-agent check the work. Then a custom harness fans out one session per company and merges results. The transcript ends mid-demo; the schedule part is announced, not shown. Much is product detail.
## Ideas the course can use
- Self-checking by outcome: give task plus rubric; the agent does the work; a separate grader agent judges against the rubric; if not met, retry up to a maximum. (→ lesson 34)
- Orchestrator with specialist sub-agents (extractor, risk reviewer); each runs in its own thread and reports back; a self-copy can be spawned. A sub-agent gets the prompt and tools, not the transcript. (→ lesson 5)
- Map and reduce: one session per company, then merge scores. (→ NEW: fan-out and merge)
- Shared memory across sessions, per user and per organisation; a "dreaming" step consolidates memories from many transcripts. Only memory is covered now, not skills or prompts. (→ NEW: learning across runs)
- Skills are living documents; updating one changes every later session. (→ lesson 5)
- Credentials: the sandbox holds a placeholder, and the real secret is swapped in at the network edge only for allowed domains. (→ NEW: secrets the agent never sees)
- Steering: a new message queues; no rewind or fork yet. (→ lesson 34)
## Evidence and numbers
- Tasks can run "hours, days, weeks, and even months" [00:13:22] (claim, vendor).
- Demo analysis "about 10ish minutes" [00:19:17].
- Grader is at the whole-session level; "no currently support for like a sub outcome definition" [00:32:17] (fact candidate: limits of self-grading).
- Loop and cost guards: "not something we offer today" [00:27:56] (fact candidate: no per-session budget in that product at the time).
- Session forking "on our road map" [00:28:58].
## Against the course
- Lesson 34 (if it treats grading as independent per sub-task): here the grader checks the final result only, by the same orchestrating agent that asked for it. Worth a note on who grades whom.
## Usable material
- Non-code: a research report on a company, with a rubric and a score card in a fixed shape.
- Diagnosis: the grader passes because the rubric only checks that a file exists, not that numbers are right.
- Explanation prompt: why give the grader a separate agent and a written rubric?
- Recall: what is shared between sub-agents and what is not (memory yes, transcript no).
