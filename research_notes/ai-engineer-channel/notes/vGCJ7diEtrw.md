# What It Actually Takes to Build a Software Factory — Tereza Tížková, Factory
- id: vGCJ7diEtrw · url: https://www.youtube.com/watch?v=vGCJ7diEtrw · date: unknown · minutes: 22
- speaker / org: Tereza Tížková, Factory (vendor of an agent platform)
- substance: 4
- lessons: 54, 55
## Gist
A factory is the whole loop of making software with autonomy (signals, priority, orchestration, execution, validation, testing in production, learning), not a coding agent or a swarm of them. Three traits: agnostic (of models and of how you already work), autonomous (long-running, with trust and governance), always improving. The talk covers model routing for cost, long runs with a maker/validator split, keeping context small, and a readiness check of the codebase.
## Ideas the course can use
- Writing code is the easy part; the rest of the loop is the challenge. A factory is not a swarm. (→ 54)
- Loops need a clear definition of done; with open-ended tasks that is hard, and agents can "cheat" by passing a weak test instead of doing the job. (→ 27, → 31, → NEW: a done-contract)
- Orchestrator writes a validation contract before any work; workers run in sequence (fresh context for each); validators judge work they did not write. Validation took about 40% of one long run. (→ 33, → 55)
- Two kinds of validator: a scrutiny check (linters, types, tests) and a user-testing check that operates the finished product and clicks through, since a result can look right in code and not work. (→ 27, → 33)
- Routing by difficulty: rate the task (prompt shape, tools, size), choose the cheapest model predicted to be enough, switch up if it fails. Also helps speed and fallback when a provider fails. Different defaults per role (marketing, sales, engineering). (→ 41, → 47, → 17)
- Cost saved without cutting use: lower-default models, caching, no hard limit but visible results. (→ 41)
- Progressive disclosure of tools: show a short list, load full tool descriptions only when needed; hundreds of tools bloat context and cause wrong tool picks. Nothing removed, just hidden. (→ 46, → 22)
- Readiness check: without a structured, documented, tested codebase, adopting agents can make things worse; results are like a power law. (→ 53, → NEW: is the work ready for a factory)
- Unwritten rules of a team; package skills and context as reusable plugins; auto-update documentation. (→ 36, → 46)
## Evidence and numbers
- "save for example 25% but even more probably" from routing, called a conservative benchmark [00:07:30] (vendor claim, fact candidate with caveat)
- Real mission "ran 16 hours"; validation "even 40% of the whole process" [00:12:20] (vendor example)
- Missions "can run for weeks" [00:04:30] (vendor claim)
- Deferred tools: "can save 50% of tokens or more" [00:16:40] (vendor claim)
- A company's token spend kept growing while money spent fell, via defaults, caching, no limits but visible results [00:06:00] (secondhand, a tweet by a CEO)
- Stanford data said that without structured code, AI can make code worse [00:17:50] (secondhand, unsourced here)
## Against the course
- She says agents work "in sequence, not in a swarm" for a fresher context; nuance for any lesson that praises parallel workers (check 47).
- Optimistic claim that humans only "decide what to build"; the course also has humans defend and diagnose.
## Usable material
- Diagnosis: a migrated product looks complete in the code but is a dummy; no validator operated it. First wrong: validation without use.
- Diagnosis: the agent passes its tests by weakening them. First wrong: the done-contract.
- Prediction: route all work to the top model versus by difficulty; cost and speed.
- Non-code: a report where a validator checks the numbers against sources, and a second reader tries to use the report to answer the original question.
