# The Infinite Software Crisis – Jake Nations, Netflix
- id: eIoohUmYpGI · url: https://www.youtube.com/watch?v=eIoohUmYpGI · date: unknown (not in meta) · minutes: 19
- speaker / org: Jake Nations, Netflix
- substance: 5
- lessons: 25, 48
## Gist
AI makes the easy path frictionless, so code piles up faster than anyone understands it. Easy (close at hand) is not simple (untangled). His fix is three phases with a human check at each: research, plan, implement. The thinking stays with people. For a hard migration, a human first did one by hand, to learn the hidden rules.
## Ideas the course can use
- Easy versus simple: easy means adjacent, simple means not entangled. AI maximises easy and the cost shows later. (→ lesson 48)
- Chat drift: each new instruction overwrites earlier decisions; by turn 20 you manage context, not a design. Dead code, tests "fixed" to pass, fragments of three solutions. (→ lesson 25, 48)
- An agent treats every pattern in a codebase as one to keep; debt does not register as debt. It cannot tell essential from accidental complexity. (→ lesson 48)
- Research, plan, implement as three artifacts, each checked by a human before the next. The research check is "the highest leverage moment". The plan is detailed enough that a junior who copies it line by line succeeds ("paint by numbers"). (→ lesson 25)
- Review is faster against a plan: you check conformance, not whether something was invented, so background agents become safe. (→ lesson 25)
- A hard migration agents failed at only worked after humans did it by hand once, then fed that pull request as the seed example. "Earn the understanding." (→ NEW: human-first seed example for a hard change)
- Skipping thinking erodes your ability to spot problems; pattern sense comes from past pain. (→ lesson 48, NEW: skill atrophy)
- Context compression: pick what to include; a huge codebase became a short spec. (→ lesson 25)
## Evidence and numbers
- "around a million lines of Java... about 5 million tokens" [00:10:06]; "5 million tokens became 2,000 words of specification" [00:10:47] (fact candidates: one codebase, one team)
- "no silver bullet" and "simple made easy" are cited as sources [about 00:02:00] (sources, not claims of his)
## Against the course
- none found. He says it is not better prompts, models or specs; it is understanding. This nuances any lesson that treats a good spec as sufficient.
## Usable material
- DIAGNOSIS: a 20-turn auth chat ends with two auth libraries, broken sessions, dead code; find the first turn where the design was overwritten.
- DIAGNOSIS: an agent refactor spirals on tangled authorization code; find the missing step (no human first pass, no essential/accidental split).
- Non-code: a policy rewrite where every old clause is copied as if it were required.
- Explanation prompt: why is checking a plan faster than checking code?
- Prediction: agent given a tangled legacy refactor with no seed example; options: succeeds, spirals, preserves old logic in new form.
