# Automating Large Scale Refactors with Parallel Agents - Robert Brennan, OpenHands
- id: rcsliSIy_YU · url: https://www.youtube.com/watch?v=rcsliSIy_YU · date: unknown · minutes: 76 (workshop; the useful part is the first 35)
- speaker / org: Robert Brennan, co-founder and CEO, OpenHands (open-source coding agent)
- substance: 4
- lessons: 37, 39, 35, 41
## Gist
Big maintenance jobs (CVE fixes, migrations, type annotations) are too big for one agent run, so you decompose them into PR-sized pieces, run one agent per piece, verify each piece, and merge. The talk shows a batch-graph tool (verifier plus fixer per batch) and a live workshop that fans one agent per vulnerability. Goal is about 90 percent automation, not 100.
## Ideas the course can use
- Good decomposition has four tests: each task fits one commit or PR and an agent can one-shot it; tasks can run in parallel; each is quickly verifiable (CI green); dependencies and order are clear. Same tests as splitting work among people. (→ lesson 39, 35)
- Three ways to split: piece by piece (file, directory), dependency order starting at leaf nodes, and scaffolding that lets old and new worlds coexist so each piece can be checked alone, removed at the end. (→ lesson 35, 39; scaffolding is non-obvious and good for a prediction)
- Verifier and fixer as a pair per batch: verifier marks a batch red or green, fixer opens a PR, human reviews, merge unblocks the next batch; goal is "every node green". (→ lesson 44, 26)
- Parallel fan-out tolerates failure: one stuck vulnerability does not block the rest; "we do not have to get to 100 percent to have value". (→ lesson 37, 41)
- Four ways to share context between agents, from worst to best: share everything (same as one agent, window fills), human pastes by hand (does not scale), agents edit a shared notes file (they push unimportant things; needs review), agents message each other (more non-determinism). (→ lesson 40, 16)
- Agent-to-agent chat can loop on nothing: two agents ended in a loop of wishing each other "zen perfection". (→ lesson 40; diagnosis)
- Why long tasks fail: context limits, "laziness" (migrated three of 100 services and asked for a team), missing domain knowledge, compounding early errors. Human side: intuition you cannot convey, no definition of done. (→ lesson 33, 7)
- Cloud sandbox lets agents run without a human pressing "yes" on every command. (→ lesson 19, 22)
## Evidence and numbers
- "30x improvement on time resolutions for these CVEs" at a client with thousands of repositories [00:09:21] (fact candidate for lesson 37/41; client unnamed).
- "Start with three to five concurrent agents... more than that your brain starts to break" [00:17:07] (human review limit; lesson 37/48).
- Large users run "hundreds even thousands of agents concurrently" with PRs sent to individual teams [00:17:07].
- "You're not going to see 3,000% productivity for all software engineering... more of that 20% lift" [00:13:55] (speaker's view).
- Core agent folder in demo: about 380 files, 60,000 lines [00:18:39].
## Against the course
- Lesson 38 (single writer, many thinkers) pushes few writers; here many agents write in parallel into one branch, safe only because the batches are split by dependency. Nuance, not contradiction.
## Usable material
- Diagnosis: two agents chat with each other and burn tokens in a loop; or "migrated 3 of 100 and stopped".
- Non-code: a policy change across 100 contract templates, split by template, one reviewer sees each.
- Lever idea: batch size versus review time.
- Workshop setup steps (tokens, Docker): skip.
