# Hacking Subagents Into Codex CLI — Brian John, Betterup
- id: 5eJqXtevlXg · url: https://www.youtube.com/watch?v=5eJqXtevlXg · date: unknown (not in meta.json) · minutes: 14
- speaker / org: Brian John, BetterUp
- substance: 2 (a how-to for one tool; one general point on what a sub-agent is)
- lessons: 17
## Gist
A sub-agent is "just another instance of the main agent". John builds it for a coding CLI that lacks sub-agents: the parent runs a wrapper script, the script starts a child agent with a prompt and a role, the child writes its answer to a file, and the script prints it back. Most of the talk is permission and sandbox fiddling for one product.

## Ideas the course can use
- A sub-agent as plain mechanics: a second run with its own context, a role prompt, and a result file; only the answer goes back to the parent. This demystifies lesson 17 well. (→ lesson 17)
- The role is a small definition: a name, how much reasoning effort, and a prompt. Light work gets light effort. (→ lesson 17)
- The parent needs two instructions in its instruction file: when to use sub-agents and which ones exist. Without that it will not call them. (→ lesson 17)
- Cost of the detour is time: his harness runs them one after the other, and a big task can take 10 to 20 minutes, so the wait is part of the price. (→ lesson 17)
- Permission design shapes behaviour: the harness approves a command once only if it looks the same each time, so he passes the query through a file, not as arguments, to avoid a prompt on every call. (→ lesson 19, → NEW: how approval design pushes tool design)
- Security check using a three-ability rule (untrusted input, private data, state change or outside contact); he judges his own case "lower risk, not no risk". (→ lesson 20)

## Evidence and numbers
- "it can take up to 10 minutes. I've actually seen them take longer, up to 20 minutes sometimes" [00:11:21] (his experience with big code bases; not a fact).
- "the sandbox prevents its access to the credentials in your home directory since it's outside of the workspace" [00:03:07] (a tool-specific detail; skip).
- He says the wrapper script is "only 72 lines" [00:07:00 area, segment 00:06:47] (shows how small a sub-agent is).

## Against the course
- none found. He says the sub-agent's context use "doesn't end up in your main context window", which matches lesson 17; it does not mention the cost of lost detail in the answer.

## Usable material
- Non-code: a research agent that hands "find the three comparable campaigns" to a sub-agent and gets back one page.
- Explanation prompt: what two things must the parent be told before it will use a helper?
