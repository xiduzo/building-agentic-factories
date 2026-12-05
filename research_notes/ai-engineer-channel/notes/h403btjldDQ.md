# Paperclip: Open Source Human Control Plane for AI Labor — Dotta Bippa
- id: h403btjldDQ · url: https://www.youtube.com/watch?v=h403btjldDQ · date: unknown · minutes: 24
- speaker / org: Dotta Bippa, creator of Paperclip (open-source agent orchestrator)
- substance: 2
- lessons: 53, 54
## Gist
A product demo of an orchestrator that models agents as an org chart (CEO, CTO, coders, marketing) with tasks, approvals and budgets, and works for non-code work such as video, marketing and finance. Mostly a pitch; a few general ideas on required reviewers, approvers and tuning each agent's instructions.
## Ideas the course can use
- Org chart as the shape of a factory: a top agent splits work down to specialists, and can hire new workers and give them skills, with human approval of each hire. (→ 54, → 17)
- Two different roles on a task: a reviewer (QA, loops with the maker) and an approver (a manager who accepts for the brand). A rule "when the assignee finishes, QA must run" is a workflow, not a prompt wish. (→ 33, → 53)
- Routines: reusable scheduled or manual tasks with variables, instead of a folder of prompts to copy. (→ 46 or 55)
- Per-agent and per-project budgets; most agents may use cheaper models, only the strongest need a top model. (→ 41, → 47)
- Context built into the system (brand guide, stats dashboard, skill) is why a video took five minutes, not a week; with a bare agent you would collect it by hand each time. (→ 46)
- Feedback from past runs feeds the skill (always 2-second cuts, not 6); a "skill consultant" agent diagnoses agents that ignore skills. (→ 53, → 36)
- Build the organization agent by agent; large template orgs of 130 agents give poor results unless each is shaped. (→ 54)
- Default of one run at a time per agent; concurrency is a setting. (→ 47)
## Evidence and numbers
- "crossed this week 40,000 GitHub stars" [00:03:00], then 50,000 [00:21:50] (vendor claim, not for lessons)
- Released March 4, demo April 8 [00:07:30] (ages; skip)
- Video made "within about 5 minutes" after a one-line prompt and a plan review [00:05:50] (vendor anecdote)
## Against the course
- "Do not worry about AI taking your job ... in charge of thousands of agents" [00:23:40] is an unsupported promise; the course should not echo it.
- The "zero-human company" tagline versus the course's focus on the human who designs, diagnoses and defends. He himself says the human stays "the CEO" and "invoke your taste".
## Usable material
- Non-code: a marketing org where a content strategist and a video writer share a brand guide; a report from saved bookmarks.
- Explanation prompt: why does a reviewer who is a different agent than the maker not replace an approver?
- Prediction: the maker is told to test in the browser before returning; with 30 tabs open it often does not. What makes it reliable? (a gate in the workflow)
