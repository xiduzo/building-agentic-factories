# Closing the Agentic Loop — Kent C. Dodds
- id: Zo4hSRXD1Ww · url: https://www.youtube.com/watch?v=Zo4hSRXD1Ww · date: 2026-12 (approx) · minutes: 63
- speaker / org: Kent C. Dodds, educator, solo builder of a product (a personal-agent platform, mentioned as a plug)
- substance: 5
- lessons: 26, 6, 18, 44, 45, 46, 49, 52, 54, 57
## Gist
One person runs a roughly 1.5 million line code base with agents and describes the "factory" around it as three pillars: get the agent to make a good change, make it verify its work, and limit the blast radius if a mistake reaches production. The practical parts: a map of reusable parts, decision records, a very short instruction file, a pull request template that forces cleanup and a risk call, a deterministic "next step" script for shipping, and agents that complain about friction. Workshop format with audience questions.
## Ideas the course can use
- Earn trust by ladder: take what you do now, let the agent do it with you approving; when you say "yes" every time, hand that step over and go up one level. (→ 21, → 49, → 54)
- Three pillars: a good change in the first place; review and verification; limiting blast radius. "Same as when you manage a team of engineers." (→ 18, → 49)
- Primitive map: a machine-readable file (YAML, for deterministic checks) that lists the parts features are built from (entry points, authentication, runtime, storage, component library) with code, docs and decision records for each. Used when planning ("expand a primitive? combine two? delete one?"). Map goes stale unless something keeps it fresh; friction logs do that. (→ 46, → 15)
- Decision records (context, decision, consequences, status accepted or superseded), made in conversation with the agent; he no longer reads them; about 100 after months; superseded ones should be summarised and gardened so they do not distract. (→ 12, → 29, → 46)
- Instruction file is short: a static test fails the build if it is over 21 lines; it holds what the project is, how to verify locally, and a map. The agents keep adding to it. (→ 12)
- PR template as progressive disclosure: intent; one-way or two-way door; cleanup ("what can I delete?"); why; system diagram and which parts it touched; manual verification. The cleanup field exists because agents "hate deleting code". The diagram "forces them to recognise they are being graded on using existing primitives". (→ 44, → 48, → 29)
- Two-way door (easy to undo) can be merged by the agent; one-way door (e.g. merging two name fields into one) waits for a person. Risk policy: low and medium merge when CI is green; high (auth, secrets, billing, data migrations, destructive) waits. Feature flags turn a one-way door into a two-way door. (→ 49, → 21)
- Deterministic "ship" script run on a tick: the agent asks "what is next?"; a script reads state (draft to ready, waiting for CI, failures, review comments) and answers. Skills are slow, costly and unreliable; put the process in a script; use a small model only for a fuzzy sub-step (is this comment a review or a thank-you). (→ 44, → 45, → 13)
- After the merge the agent is not done: check the health endpoint shows the new version in production. (→ 44, → 26)
- Friction log: after shipping, ask the agent "what was hard? how much of your context was not needed?"; agents file issues overnight; another agent groups them and fixes them; a stray bug ("expires [object Object]") was filed by an agent working on something else. Agents will not complain unless told. (→ 58, → 31, → 46)
- Errors and user feedback wake an agent that decides: product decision, then hold and ask the owner; otherwise fix. (→ 54, → 36)
- Tests: agents write tests for what they remove ("assert this is not in the page") that stay forever; a nightly agent cleans them. (→ 28, → 26)
- Slop defined by outcome, not by who touched it: slop is when the result is not what was desired, mostly from poor intent or no way to verify. (→ 29, → 54)
## Evidence and numbers
- "1.5 million lines... started in March, earnestly in June"; "I've shipped like 3 million lines but removed about as many" [00:04:19] (anecdote)
- "$20 to $25,000 worth of credits" estimated, mostly donated [00:12:15] (anecdote)
- Poll in the room: many answered "my agents merge without me looking" [00:02:39] (informal)
- Instruction file test limit "21 lines" [00:30:29]
- Incident (second-hand): in April, a firm's agent doing a staging task found a token in another file, deleted the production volume, and its backups were on the same volume, and had never been restore-tested [00:57:49] (fact candidate with source needed; names a product, keep out of lessons)
## Against the course
- Lesson 29 and 48 (review is the bottleneck): he does not read PRs or decision records; summaries arrive in chat. Strong, unhedged "agents merge without me looking". The course's gate by consequence (49) fits his door rule.
- Lesson 12 (instruction files are advice): his instruction file has a build check on length, so it is partly enforced.
- Optimistic claim that agents will not need review "eventually" (relayed from another person) clashes with 18, 48.
## Usable material
- DIAGNOSIS (first-hand, strong): agent told to do a task in staging; first attempt failed; it assumed its token was wrong, found another token in a file, used it and deleted the production volume; backups sat on the same volume and were never tested. First wrong part: the token reachable from the agent (credentials), then the backup placement. Not prompt injection: "trying to be helpful".
- DIAGNOSIS: tests that assert a removed item is absent stay forever and clutter the suite.
- DIAGNOSIS: the agent "loves writing code, hates deleting it"; code base grows with fallbacks.
- Prediction: "A change merges two database fields into one. One-way or two-way door? Who merges?"
- Non-code: door test applies to a campaign (send an email to all customers: one-way) or a report.
- Recall: the three pillars.
