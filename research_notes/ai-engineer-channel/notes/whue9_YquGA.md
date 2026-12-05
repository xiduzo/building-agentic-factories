# Building an Autonomous Engineering Org — Angie Jones, Agentic AI Foundation
- id: whue9_YquGA · url: https://www.youtube.com/watch?v=whue9_YquGA · date: unknown · minutes: 17
- speaker / org: Angie Jones, Agentic AI Foundation (previously led AI enablement at Block, an engineering org of 3,500)
- substance: 4
- lessons: 55, 57
## Gist
How a large engineering org moved from "90% use AI" with no faster shipping to agents that finish tasks: a maturity model of the engineer's relationship with agents, a small group of chosen engineers who prepared their repositories, delegation from the places where work already arrives (chat, trackers), and then fixes for the new limits (review, machines, knowledge of what depends on what). Ends with a layoff and open questions about where it leads.
## Ideas the course can use
- Use is not impact: 90% of engineers used AI in the editor, yet features did not reach customers sooner. Three phases: experimentation, adoption, impact. (→ 53, → 31)
- Maturity stages 0 to 5: no AI; autocomplete; chatting with agents but no PRs; delegating a task and reviewing; several agents in parallel; complete tasks delegated and results shippable without guidance. (→ 53, → NEW: autonomy ladder, with rnDm57Py54A)
- Do not rely on everyone leveling up: "1% create, 9% interact, 90% passively consume"; pick about 50 chosen engineers from critical teams, with 30% of their time, to find patterns, and make their work live in the repository so the whole team gains. (→ 53)
- Make the repository ready: context files, rules, repeatable workflows (commands, skills), an AI reviewer with instructions on what matters, attribution of AI work on PRs; layered rules, general at the root, specific per service. Each team picks what fits; teams of similar shape converge. (→ 46, → 54)
- Delegate where work already arrives: chat thread discussion, diagnosis, options, vote, implement, PR in about five minutes; tickets assigned to an agent so the agent is part of the sprint (one team ran out of work twice). (→ 55, → 12)
- New limit after parallelism: review. An AI reviewer, and an auto-fix loop where another agent fixes the issues the reviewer finds and commits them. (→ 33, → 31)
- Parallel agents bump into each other and exhaust laptops: isolated cloud workspaces per agent. (→ 47, → 45)
- A machine-readable map of everything and what depends on what (25,000 repositories) lets an orchestrator plan across code bases, with agents exploring parts in parallel. (→ 46, → 44)
## Evidence and numbers
- "about 90% of our engineers" used agents regularly, yet the CEO saw no faster shipping [00:00:50] (company claim)
- After 3 months of the champions program: "AI-authored code was up by 69%, reported time savings increased 37%, and automated PRs increased 21 times" [00:12:40] (fact candidate, self-reported, mixed measures)
- "about 50 engineers", "at least 30% of their time" [00:05:50] (design detail)
- "3,500-person engineering org", 12,000 employees, 25,000 repositories [00:00:00, 00:15:30]
## Against the course
- She says AI-reviewer bots "sucked so badly" early that making them mandatory annoyed engineers; later fine once repos were ready. Nuances any lesson that places an automated reviewer early.
- The ending (layoffs) questions "defend": a factory can succeed on its goal and still raise the question "to what end?" The course should not skip the human cost, but it makes no claim in the talk about cause.
## Usable material
- Diagnosis: tools in use by 90% of staff, no change in delivery speed. First wrong: use stayed inside the editor and nothing changed in how work is delegated or shipped.
- Diagnosis: three times more PRs, review queue grows.
- Prediction: tickets assigned to an agent; team runs out of sprint work; what changes (planning, intake).
- Non-code: finance or legal teams delegating from the chat tool where requests already arrive.
- Explanation prompt: why choose a few people to build patterns instead of training everyone?
