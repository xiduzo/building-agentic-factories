# Backlog.md: Terminal Kanban Board for Managing Tasks with AI Agents — Alex Gavrilescu, Funstage
- id: zMXKhhwiCIc · url: https://www.youtube.com/watch?v=zMXKhhwiCIc · date: not in metadata · minutes: 14
- speaker / org: Alex Gavrilescu, Funstage (author of an open-source task tool)
- substance: 3
- lessons: 35, 43 (also 25, 26, 30)
## Gist
A short demo of a task board that lives as Markdown files in the repository. A request becomes a small task with a description and testable acceptance criteria; the agent then writes a plan; only after that does it write the work. The author reviews at three points: the task, the plan, the result. Small tasks keep the agent inside its context window and keep scope fixed.
## Ideas the course can use
- Break a big feature into small, atomic tasks, each with acceptance criteria that can be tested. The criteria define what is in and what is out of scope. (→ lesson 35, 25)
- Three review points, cheap to costly: after the task is written (did the agent understand my intent?), after the plan (is it going the right way?), after the result. The first two catch errors before any work is done. (→ lesson 29, 35, 36)
- The work queue is plain files in the repository: the agent reads and writes the board with the same tools it uses for work, and humans read it too. (→ lesson 43, 45)
- The agent acts as a newly hired person: it first reads how the project works, then how to create a task, then does it. A tool that exposes its own instructions as readable guides (create, execute, complete) lets the agent learn the process. (→ lesson 46, 13)
- A definition of done is checked when the task closes: criteria ticked, other requirements met. (→ lesson 26)
- If a task goes wrong: roll back, change the criteria or the description, restart from the plan. The task is the unit of redo. (→ lesson 35, 45)
- Tasks with no dependencies can run in parallel in separate working copies. (→ lesson 37)
## Evidence and numbers
- "Backlog code has been written 99% by AI agents" [00:13:42] (speaker's claim about his own project; anecdote).
- No measured results.
## Against the course
- none found. The talk is one person's workflow, not evidence that it scales to teams.
## Usable material
- Non-code: a campaign brief split into small tasks, each with checkable "done" lines (headline under 8 words, one call to action) and a review of the plan before any copy is written.
- Prediction: which review point finds a misunderstood request most cheaply: task, plan, or result?
- Explanation prompt: why are acceptance criteria written before the agent plans, not after?
