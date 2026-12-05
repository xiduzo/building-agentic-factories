# From Writing Code to Designing Systems: How the Developer Role is Changing — Chris Noring, Microsoft
- id: GdvKNwMcfd0 · url: https://www.youtube.com/watch?v=GdvKNwMcfd0 · date: unknown · minutes: 23
- speaker / org: Chris Noring, Microsoft (developer advocate)
- substance: 2 (a tool tour: repo guidance file, skills, custom agents, delegate)
- lessons: 53
## Gist
He says the developer's centre of gravity has moved from the editor to a command line where several agents work, with the editor kept as a control board. He lays out three layers of guardrails: a repo-wide guidance file, skills (a fixed recipe the agent must follow), and custom agents (a role with its own tools). Work is delegated to a cloud agent, which returns a draft pull request for a person to review and merge.
## Ideas the course can use
- Three layers of constraint: repo guidance (intent, architecture, "never change the architecture unless told"), skill (a repeatable recipe with a strict contract), custom agent (a persona with limited tools, e.g. a researcher that can search but not edit files). (→ 46 agent-ready workspace, 18)
- Constrain by tools: a researcher agent that cannot create or edit files. (→ 18, 52)
- Delegation ends in a draft pull request: agents run in a sandbox and "can create a PR", which puts the human in the loop. (→ 22, 48)
- Agents "go between genius and oh my god, I can't believe you did this": the need for a harness. (→ 18)
- "20 times more code could be 20 times more slop." (→ 48)
## Evidence and numbers
- "20 times the developer we used to be" [00:21:35] (a claim, not measured; do not use).
- Hiring managers say engineers now bring working demos, not slide decks [00:04:51] (anecdote).
## Against the course
- None found. His claim of 10x, 20x or 100x developer is unsupported; the course's cost per accepted result (47) is the counter.
## Usable material
- No failure story. Possible non-code analogue: a style guide plus a fixed recipe for a press release plus a role "fact checker" with read-only tools.
