# From Context to Memory: Your Agents Need a Real Memory Layer
- id: BIhiYL4U9_M · url: https://www.youtube.com/watch?v=BIhiYL4U9_M · date: unknown · minutes: 17
- speaker / org: Anders Swanson, developer advocate, Oracle AI Database
- substance: 4
- lessons: 16, 24
## Gist
Swanson says a context window is the input of one run, not memory. When a session ends, what it learned is thrown away, and the next agent repeats the work. Memory begins when useful experience becomes managed state. He gives a full life cycle (form, recall, evolve, evaluate), a list of memory types, and a list of ways a memory layer goes wrong: stale, poisoned, conflicting, leaked, too many weak matches, silent drift at scale. He is a database vendor and argues for a database; the failure list holds without that.
## Ideas the course can use
- Window is not memory; bigger windows and scratch files are workarounds. Files do not give governed recall and do not scale across many users. (→ lesson 16)
- Life cycle: form (distil facts, do not dump transcripts), recall (mix of searches), consolidate (merge duplicates, resolve conflicts), evaluate (feedback on use). (→ lesson 16)
- Four types: episodic (past events), semantic (facts and preferences), procedural (how a task is done), working (what we do now, short-lived, may be promoted). (→ lesson 16)
- Forming a memory: strip secrets and personal data first, then enrich, scope (agent, team, organisation), keep the episode it came from as provenance, apply policy, store. (→ lesson 16, lesson 24)
- A memory has a scope, a valid-until time, a last-used time, and an audit record (who made it, what for). (→ lesson 16, lesson 53)
- Failure modes of memory, each a possible diagnosis: stale (the project moved to another build system and the old rule remains), bad scope (a user sees another user's history), poisoned (an untrusted source plants a lasting instruction), conflict (two memories say opposite things and both rank high), over-recall (many weak matches crowd the context card), irrelevance, leakage, silent drift (works at a thousand records, fails at a million). (→ lesson 16, lesson 24, lesson 53)
- Feedback closes the loop: if an agent used a memory and the run failed, lower its score; if it helped, promote it. (→ lesson 16, lesson 52)
- A "context card": the small packet of scored evidence an agent receives from recall. (→ lesson 16)
## Evidence and numbers
- None measured. Statements are design advice. "Works fine at a thousand records ... weird results at 50,000 or a million" [00:15:15] (illustration)
## Against the course
- Lesson 16 teaches compaction, notes and resets (inside one session). This talk is about memory across sessions and users, which the lesson does not cover; check lessons 16 and 33 for that. It also says a file-based scratch pad does not scale; lesson 16's notes work for one user and one task, so keep the scope clear.
## Usable material
- Diagnosis: an agent keeps using the old build tool; first wrong point is a memory with no valid-until time.
- Diagnosis: poisoned memory from a web page; first wrong point: write without review.
- Prediction: two memories disagree; which does retrieval show? (both).
- Recall question: name three types of memory and when each is used.
