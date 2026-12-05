# Unlocking AI Powered DevOps Within Your Organization — Jon Peck, GitHub
- id: C1NivhYS1sI · url: https://www.youtube.com/watch?v=C1NivhYS1sI · date: unknown · minutes: 22
- speaker / org: Jon Peck, developer advocate, GitHub
- substance: 2
- lessons: 42, 44
## Gist
A rollout guide for teams: start with the person working next to the agent in the editor, on existing code, then move to team files with shared rules, then to agents that work alone on their own branch. Governance (privacy, excluded files, org-wide policy) comes in the middle. It is a vendor talk, but the order of steps is clear.
## Ideas the course can use
- Learn on existing code first, not on a new toy project: that is what daily work is, and it teaches how to shape prompts and context. (→ 42)
- Narrow the context: give the agent only the folders that matter, which makes it work and also keeps it from doing other things. (→ 42, → 12)
- Revert freely: "there's not as much cost to blowing away huge amounts of code as there used to be"; commit at each good step so you can go back [00:06:18]. (→ 44)
- Team rules live in a file in the repo that the agent reads; the lead keeps it current when the team decides something (lint rules, patterns). (→ 42, → 16)
- Named collections of example repos ("knowledge bases") for a topic such as accessibility or internal APIs. (→ 42)
- Autonomous work is safe because of the box around it: its own branch, a protected environment, a human step to complete the PR. Agent review enters as an assignee whose comments are suggestions a human accepts or rejects. (→ 44, → 41)
- Write the issue like a well-shaped prompt (focus, exact outcomes, tests); if the result is bad, throw away the PR, refine the issue, assign again. (→ 28)
- Early wins are outside new code: tests for existing modules, documentation, deployment files, security scans. (→ NEW: start where the lift is, not at code writing)
- Make it safe to be wrong: share failures in chat, then move what was learned into a shared guide. (→ 53)
## Evidence and numbers
- "up to one and a half times in feature points ... averages more around 30%" [00:00:00] (vendor-observed, no source given; weak).
- Tests: "about 10% of the time it would normally take" for a working skeleton [00:14:26] (his estimate).
## Against the course
- none found. He treats the editor with the person as the base mode and autonomy as a later step; consistent with a gradual course.
## Usable material
- No first-hand failure story. Prediction idea: "You assign a big, vague issue to an autonomous agent. What does the PR look like?" Explanation prompt: "Why must the agent work on its own branch?"
