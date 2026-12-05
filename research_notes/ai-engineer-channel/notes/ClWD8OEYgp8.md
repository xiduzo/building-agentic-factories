# Collaborative AI Engineering: One Dev, Two Dozen Agents, Zero Alignment — Maggie Appleton, GitHub
- id: ClWD8OEYgp8 · url: https://www.youtube.com/watch?v=ClWD8OEYgp8 · date: unknown · minutes: 18
- speaker / org: Maggie Appleton, staff research engineer, GitHub Next
- substance: 4
- lessons: 37, 48, 29
## Gist
Many parallel agents on one person's machine scale the individual, but software is a team sport, and agreeing on what to build is the new bottleneck. Cheap implementation removed the early planning touchpoints, so all alignment now lands on the pull request, too late. She argues for shared sessions where the team plans with the agent before it builds.
## Ideas the course can use
- Alignment moved from before the work to after it: the old process had many touchpoints during planning and building; now all of them sit at review. (→ lesson 48; → lesson 29)
- "Coordination debt": merge conflicts from agents touching the same files, duplicated work because two people picked up the same thing, review stacks nobody has context for. (→ lesson 37, 40)
- Planning and building are a cycle, not two phases. Local plan mode that only one person sees loses an alignment point. (→ lesson 29)
- Opportunity cost becomes the real cost when production is cheap: the hard question is "should we build it". (→ lesson 41/47; → NEW: choosing what to build as a station before the factory)
- Most context needed to decide what to build is in people's heads (business, politics, vision, research, history); agents cannot discover it. (→ lesson 11, 25, 53)
- Shared session = one workspace, one branch, agent plus teammates in the same chat; non-engineers join. (→ lesson 36)
- Proactive summary of what teammates did overnight, as a fix for "they now ship five features a day". (→ lesson 53)
## Evidence and numbers
- "Nine women make a baby in one month logic" [00:01:38] (an image for why more individual output does not fix coordination).
- "The time between logging an issue and an agent opening a PR is now a couple of minutes" [00:03:09] (fact candidate: unsourced claim, avoid as number).
- Her team calls the prototype ACE; "not a primetime product" [00:06:25]. Skip the product.
## Against the course
- Lesson 29 (review the plan, not the diff): supports it and adds that the plan should be shared by the team, not just seen by one reviewer. Lesson 37 treats parallelism as a throughput gain; this talk says parallel individuals lack alignment.
## Usable material
- Diagnosis: two people each hand a ticket to an agent the same morning; two near-identical PRs arrive. First wrong point: no shared record of who took it.
- Non-code: a campaign team where three agents draft three versions of the same message because no one agreed the angle.
- Explanation prompt: "Why does cheaper implementation make alignment more important, not less?"
