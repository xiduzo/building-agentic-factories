# Total Recall: Agent Memory and Harness Engineering (workshop)
- id: xs-ob87TTzg · url: https://www.youtube.com/watch?v=xs-ob87TTzg · date: unknown · minutes: 58 (about 40 min of talk, then hands-on)
- speaker / org: Ignacio Martinez, developer advocate, Oracle
- substance: 3
- lessons: 16, 15
## Gist
Martinez says an agent is a model plus a harness. The model is rented and frozen; the harness (storage, memory, meaning layer, loop, context assembly) is the part you control and the part that makes results repeatable. His long talk covers: files versus a database for memory (files suit models, but have no transaction safety and no backup), context rot, memory types, a structured summary card for a thread, and "promoting" a worked-out workflow into a skill. Vendor talk; the second half is a notebook exercise.
## Ideas the course can use
- Agent = model + harness; the harness turns a non-repeatable model into repeatable results. Automation brings reliability and autonomy brings flexibility; good agents combine them. (→ lesson 1, lesson 3)
- Seven parts of a harness: storage, memory handling (encode, search, retrieve), meaning layer, agent loop, context assembly, plus the model. (→ lesson 3, lesson 16)
- Files vs database for memory: files are easy for the model, but many agents writing at once clash. The workaround is a separate work tree per agent, then a merge. A database adds safe concurrent writes, backup, mixed search. (→ lesson 16, lesson 44)
- Context rot: more text in the window, less attention per item; keep the window small. (→ lesson 2, lesson 16)
- Thread summary card: topics, a summary with current intent, facts and preferences, open questions, last messages. A fixed shape for what survives. (→ lesson 16)
- The unsaid: a "semantic layer" holds what colleagues know without saying (how data is modelled, what words mean here). A new colleague would need it said. (→ lesson 14, lesson 15)
- Skill promotion: after hours of a worked-out workflow, distil it into a skill, retire the old version. Continual learning in the cheap place (context, not weights). (→ lesson 14, lesson 52, → NEW: promote a worked task into a skill)
- Patience limit: cap the number of tool calls before giving up (8 to 12 for one model, found by trial). Route hard problems to a strong model, easy ones to a small one. (→ lesson 6, lesson 30)
- Put tools in a store and fetch the few that match the task, so a thousand tools cost little. Improve a tool's description to make similar tools easier to tell apart. (→ lesson 15 step 7)
## Evidence and numbers
- "8 to 12" maximum tool calls before giving up for one named model [00:55:00] (speaker's trial value; not a fact)
- Memory types listed: short-term, long-term, shared (between parent and sub-agent); episodic and procedural [00:27:00]
## Against the course
- Lesson 16 stresses notes in files. He says files lack transactions and need work trees for many agents; lesson 16 does not address many agents writing at once (check lesson 44).
- Attention "scales quadratically" is used to explain context rot [00:30:00]; the course says the work gets worse before the window is full, without that cause. Keep the course wording; the cause claim is simplified.
## Usable material
- Diagnosis: two agents edit the same notes file; first error: no isolation between writers.
- Prediction: stop after 4, 12 or 40 tool calls; which costs most and finds most?
- Lever: tool-call cap against cost and success.
