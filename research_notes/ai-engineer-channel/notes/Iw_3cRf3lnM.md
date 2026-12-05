# Self Coding Agents — Colin Flaherty, Augment Code
- id: Iw_3cRf3lnM · url: https://www.youtube.com/watch?v=Iw_3cRf3lnM · date: not in metadata · minutes: about 13
- speaker / org: Colin Flaherty, AI researcher, Augment Code (vendor; talk from 2025)
- substance: 3
- lessons: 34, 58 (also 13, 16, 26, 46, 47)
## Gist
The speaker's team built a coding agent and let it write most of its own code. Over 90% of about 20,000 lines was written by the agent under human supervision. It added integrations, wrote tests, and profiled itself to find a slow step. He then lists lessons: agents need the organisation's context, a knowledge base patches what models do not know, tests give more gain than a newer model, and cheap code shifts the bottleneck to product insight. The transcript has only two time marks, so times below are approximate.
## Ideas the course can use
- An agent that works on its own code is a form of self-improvement with a human present: it adds a tool, writes tests, runs copies of itself, reads its own logs. Used a tool it had written earlier (web search) to read documentation for the next tool. (→ lesson 58, 34)
- Profiling itself: the agent put print statements in its own code, ran sub-copies, found slow synchronous file hashing and added a process pool plus a stress test. (→ lesson 58, 47)
- Knowledge base: a set of plain documents (how to run commands in a version-control tool, tool stack, test commands, style guide) that the agent searches when it does not know something; this patches holes in the model without retraining. "Onboarding the agent to your organization is crucial", like a new hire. (→ lesson 46, 13, 16)
- Memory tool: the agent saved where the credentials file sits after asking the user. (→ lesson 16)
- Context is multiplicative: code plus chat gives more than twice the use of either. Tasks beyond code (write an announcement from recent changes, plot the growth) work only with the right integrations. (→ lesson 46, 16)
- Think in levels of complexity, not categories of tasks (frontend agent, backend agent); the technology is general purpose. Agents have other strengths than people: weak at some math, fast on a front-end feature. Do not map a weak agent to a weak engineer. (→ lesson 4, 6)
- A bug the agent wrote slipped past because no test covered it: parallel agents wrote to the same cache without a read-before-write. Hard-to-test code (parallel, cache) needs the most care. (→ lesson 26, 38)
- When code is cheap, engineering time is no longer the limit; product insight and design are. (→ lesson 55, 47)
## Evidence and numbers
- "About 20,000 lines of code ... over 90% written by our agent with human supervision" [00:00:00] (vendor self-report).
- Internal bug-fix benchmark: a model upgrade of "about 6 months" gave "4%"; letting the agent run tests and retry up to four times gave "a 20% gain" [about 00:10:00] (fact candidate: feedback from tests beat a newer model; one vendor's benchmark, 2025, review date needed).
- No other measured results.
## Against the course
- Lesson 58 says self-improvement is unproven; this is a team-level anecdote with human supervision, not an autonomous loop and not a controlled measurement. Use it as an illustration of narrow, supervised self-help, not as proof.
## Usable material
- Prediction: for a bug-fix task, which helps more: a better model or letting the agent run tests and retry? (Speaker: tests, 20% vs 4%.)
- Diagnosis: two agents write one cache file; a lock protects writes but no one reads before writing; later runs lose data. First wrong place: the missing test for parallel use.
- Non-code: a knowledge base for a finance agent: close calendar, account rules, style for variance notes.
- Lever: number of allowed test-and-retry rounds against fixed bugs.
