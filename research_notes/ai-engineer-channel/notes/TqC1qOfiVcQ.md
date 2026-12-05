# Claude Agent SDK [Full Workshop] — Thariq Shihipar, Anthropic
- id: TqC1qOfiVcQ · url: https://www.youtube.com/watch?v=TqC1qOfiVcQ · date: unknown (meta.json has none) · minutes: 112
- speaker / org: Thariq Shihipar / Anthropic
- substance: 4
- lessons: 5, 6, 17
## Gist
A two-hour workshop on how to design an agent. The agent loop has three parts: gather context, act, verify. The speaker argues that a general tool (the shell and a file system) beats many narrow tools, and that the hard design work is the context search, the checks and the sub-agents, not the plumbing. Much of the time is questions; the live Pokemon demo is thin.

## Ideas the course can use
- Agent loop = gather context, take action, verify the work. "Think about how it finds context" is the step people skip. (→ lesson 5)
- Three ways to give an agent power: narrow tools (reliable, fixed, use much context, not composable), shell (composable, low context, slower to discover), generated code (most flexible, slowest). Keep tools for atomic, hard-to-undo actions (send an email, write a file the user must approve). (→ lesson 6)
- Agentic search is a design choice: turn the data into a form the model already knows (a table into SQL queries, a range string, XML). Try several forms and read what the agent does. (→ lesson 5)
- Verify as early and as often as you can; first ask what can be checked by a rule. Example: the tool refuses a write to a file the agent has not read, and says why. The model reads the error and retries. (→ lesson 17)
- A separate reviewer with a fresh context (not a fork of the author's) avoids context pollution; one prompt asks it to critique work "by a junior analyst". (→ lesson 17)
- Good agent candidates are work you can verify and undo. Code is reversible (git); ordering food through screens is not, because a mistake adds state. Ask: can you make it a reversible state machine with checkpoints? (→ lesson 17)
- Sub-agents protect the main agent's context: do much work, return one answer; also in parallel on parts of a large sheet. (→ lesson 6)
- Do not load all data into context; start small, keep a scratch pad of notes, fetch more. Clear context often when the state lives in files. (→ lesson 5)
- Progressive disclosure: skills are folders of instructions the agent reads when needed. (→ NEW: progressive disclosure of instructions)
- Layered defence ("Swiss cheese"): model alignment, harness permissions, sandbox for files and network. (→ NEW: guardrails as layers)

## Evidence and numbers
- "bash is what makes Claude Code so good" [00:15:51] (claim by the speaker, not a measured result)
- "the best form of verification is rule-based" [01:08:02] (fact candidate: preference for deterministic checks)
- Rewrites agent code "every six months" because assumptions go stale [00:34:56]
- Finance, data and marketing staff used a coding agent for non-coding work [00:07:05]

## Against the course
- None found strongly. Nuance: he says do not script the step order; let the agent choose (a read-only question needs no verify). A lesson that fixes a pipeline order should say when a fixed order is better (his GitHub triage bot is workflow-like).

## Usable material
- DIAGNOSIS: agent ordered the wrong item in a delivery flow; the mistake could not be undone, only compounded [01:11:26].
- DIAGNOSIS: an email agent searched "Uber or Lyft", got 100 emails, then added the prices in its head. Fault: no checkable intermediate (no file of prices to check) [00:17:32].
- Non-code: spreadsheet agent (search, edit, verify); "locked in a room, what tools would you want" [01:04:46].
- Explanation prompt: where would you put a verification step in a report-writing agent, and which can be a rule?
