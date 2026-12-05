# Collaborating with Agents in your Software Dev Workflow - Jon Peck & Christopher Harrison, Microsoft
- id: G1hhmz6mXT0 · url: https://www.youtube.com/watch?v=G1hhmz6mXT0 · date: unknown · minutes: 64
- speaker / org: Christopher Harrison and Jon Peck, GitHub advocates (Microsoft)
- substance: 2
- lessons: 42, 53
## Gist
A hands-on workshop on one vendor's coding agent. About half of the 64 minutes is room logistics (invitations, network trouble). The useful parts are a short talk on context, a description of the limits built around an issue-assigned agent, and a long question and answer on what to do when the agent gets it wrong.
## Ideas the course can use
- Context is more than the prompt: the agent reads code like a new colleague, so clear names, comments and project layout are context. Terse prompts left over from old chatbots starve it: "don't be passive-aggressive with Copilot" [00:06:27]; if you know it, say it. (→ 42, → 16)
- A ladder of modes, from completion to chat, to multi-file edits, to an agent in the editor that runs tests and self-heals, to a background agent that takes an issue and returns a pull request. (→ 42)
- The background agent has a box around it: an ephemeral environment that is set up by a setup workflow, no network access beyond what you open, write access only to its own branch, and the person who assigned the issue may not review the result. "In most organizations you're not allowed to review your own work" [00:35:00]. (→ 42, → 41)
- When the output is wrong, three moves: comment to clarify; unassign, edit the issue, assign again to start from scratch; and ask why it was wrong, "nine times out of ten ... context" [00:41:26]. (→ 28, → 44)
- Instruction files: one general file plus files that apply to path patterns (test files, front-end files). No hierarchy: the model weighs all of them, so keep them consistent, "let's not start sending mixed messages" [00:50:45]. (→ 16, → 42)
- "AI does not change the DevOps flow": reviews, linters, security scans and tests all still apply [00:52:21]. (→ 44)
- The agent may touch more than you asked for, so there is "no way to guarantee" it only edits one file; the work is on a branch, so you can fix the last file by hand. Use a narrower mode when you want to steer. (→ 42, → 13)
- Many tools to choose from makes the agent pick the wrong one; name the tool for the scenario in the instruction file. (→ 14)
## Evidence and numbers
- Priced plans: about 40 dollars a month for the enterprise seat and 20 for business [00:28:44] (dated; do not use as a fact).
## Against the course
- none found.
## Usable material
- Failure, first-hand and small: the presenters' own lab had network trouble in the morning session and a fallback plan. Not a diagnosis step.
- Explanation prompt: "Why may the person who assigned the issue not review the pull request?"
- Recall: what the agent can write to (its own branch only).
- Substance is low because most content repeats other GitHub talks in this batch.
