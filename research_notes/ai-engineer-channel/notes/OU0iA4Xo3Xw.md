# Stop Prompting, Start Delegating — Ross Cefalu & Dex Horthy, Factory
- id: OU0iA4Xo3Xw · url: https://www.youtube.com/watch?v=OU0iA4Xo3Xw · date: unknown (AI Engineer workshop, 2026) · minutes: 61
- speaker / org: Ross Cefalu (Factory) and Dex Horthy (also describes himself as working on these systems); a vendor product talk with live demo and questions
- substance: 4
- lessons: 25, 39, 38, 37, 43, 48, 41, 30
## Gist
Most work is not a one-off prompt but a stream of related tasks. The product gives each stream an orchestrator (a chat that acts like an engineering manager), many worker agents each in its own cloud sandbox, a shared folder of plans, notes and handoffs, and automations. The most useful parts are the practice lessons: shared folder as source of truth, review as the bottleneck, and why a worktree stops scaling.
## Ideas the course can use
- Orchestrator that is always available and delegates everything, so a person never interrupts a worker; workers message the orchestrator, which can inject steering messages. (→ 39, → 36)
- Shared folder as the team's memory: plans, notes, handoffs, PRD, tech design, a "detection pattern" file of mistakes people keep making. Agents treat it as the source of truth, and when a surprise appears the orchestrator sends an agent back to update the requirements document. (→ 25, → 12, → 16)
- Hill climbing needs a number: a long run keeps coherence when the goal is "make this number smaller"; "make the product better" is subjective and drifts. (→ 33, → 34, → 7)
- Worktrees versus sandboxes: worktrees are fine for a few agents, but at 30 to 50 they fail on ports (agents kill each other's services), memory (three agents compile at once) and noisy performance measurements. One cloud sandbox per agent removes collisions. (→ 37, → 22)
- PR review is the first bottleneck: one person got 37 PRs in a morning; the first version produced many unmerged draft PRs. Fix: PRs made readable (a semantic walkthrough, video proof) and a limit of two open PRs per agent stream, because review bots were being thrashed. (→ 48, → 30)
- Humans pull rules out of review: an automation reads PR comments for repeated corrections and turns them into lint rules or skills. "Linters are necessary but not sufficient"; AI review catches low-hanging faults but cannot judge architecture. (→ 30, → 44, → 12)
- Upfront planning pays more on a bigger team: "the bigger your team ... the more valuable" a shared requirements document. (→ 25, → 29)
- Less prescriptive prompts gave more interesting results, but long runs need a clear north star. (→ 25)
- Non-code use: a stream per sales account; the head of finance running the books, second highest token spend. (→ 56)
- Scheduled and event-driven automations: every hour check open PRs and fix merge conflicts; webhooks for requested changes. (→ 34, → 43)
## Evidence and numbers
- "someone on my team sent me 37 PRs to review one morning" [00:55:32] (anecdote for review as bottleneck)
- A stream "running for about a week, rewriting 100,000 lines of Go into TypeScript" [00:52:04]; migration runs "for weeks" [00:05:41] (speaker claims; no success rate)
- "a work stream that's been running for roughly two weeks" with about 20,000 lines for one feature [00:25:43, 00:27:56]
- Benchmarks asked for: answered with "I don't remember any specific numbers" and a pointer to a blog post [00:59:45] (no evidence in talk)
## Against the course
- Lesson 38 ("single writer, many thinkers") and lesson 37: this talk runs many agents writing in parallel, each on its own part of the repo, and says it avoids collisions that way. Consistent if "single writer per part" is the rule.
## Usable material
- Diagnosis: a stream produces hundreds of PRs a day, none merged. First wrong step: no review design before scaling the output.
- Diagnosis: three agents compile at once and the laptop runs out of memory; or one agent kills another's service to free a port.
- Prediction: 10 agents on one laptop or 10 sandboxes; what fails first?
- Non-code analogue: an account stream per customer with a shared notes folder.
- Product pitch; benchmark claims unsupported here.
