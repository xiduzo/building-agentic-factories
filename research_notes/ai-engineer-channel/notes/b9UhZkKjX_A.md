# From Your Laptop to the Pipeline: Scaling Custom Agents with GitHub Copilot
- id: b9UhZkKjX_A · url: https://www.youtube.com/watch?v=b9UhZkKjX_A · date: unknown · minutes: 19
- speaker / org: Jose Palafox, field engineer for security and AI adoption, GitHub
- substance: 3
- lessons: 39, 10, 43, 47
## Gist
Three stages for custom agents: build one locally (a markdown file with a model and instructions), share it through a marketplace or an org repo, then run it in the pipeline on a schedule or event, with human gates between phases. Moving agents into CI makes cost and behaviour visible, which a laptop hides.
## Ideas the course can use
- Pick the model per agent job: a small model for exploring a code base, a different model provider to audit a plan written by another model (different training data, different weights). (→ lesson 30, 4)
- Reusable shared agents raise the cache hit rate and cut the bill, because people solve the same problem the same way and prompts match between turns. (→ lesson 3, 47)
- Pipeline agent chain with human triggers: an agent on a schedule finds three clean-up chances; a person says "advance this issue" in a comment; a planning agent writes a plan; an implementation agent builds; the person returns at acceptance. Money is spent only at the next phase after a human decision. (→ lesson 43, 44, 49)
- Run maintenance agents as the repository with its own budget and identity, not as one person. (→ lesson 52, 46)
- Cross-repo fan-out: issues as goals, sub-agents started in the repo each task belongs to so they hold the right permissions. (→ lesson 37, 40)
- Observing agents in CI: every run traced; alert when a run passes the P90 cost; A/B test front matter or models; if a tool call keeps failing, look. "If I can't see it, I can't optimize." (→ lesson 31, 47)
- A recurring agent problem named: duplicate code, because agents are "lazy about implementing functions and about namespacing". (→ lesson 44; → NEW: a maintenance station that sweeps for drift)
- Meta agents: one agent reads the daily reports of other agents. (→ lesson 58)
## Evidence and numbers
- A framework repo of about "200 agents" running parts of its own pipeline; a collection of "30 or so" ready agents [00:15:36] (speaker claim; weak).
## Against the course
- none found. Lesson 21 ladder: his "advance only when a human comments" fits it.
## Usable material
- Non-code: weekly agent that audits a content library for duplicates and files tickets; owner approves before any rewrite.
- Diagnosis: spend spike with no trace; first wrong point is the missing observation of agent runs.
- Product details (marketplace, commands): skip.
