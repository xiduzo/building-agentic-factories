# Building Agent Interfaces: Lessons from Chrome DevTools (MCP) for Agents — Michael Hablich, Google
- id: _B4Pv9ttFgY · url: https://www.youtube.com/watch?v=_B4Pv9ttFgY · date: n/a (not in meta) · minutes: 23
- speaker / org: Michael Hablich, product manager, Chrome DevTools, Google
- substance: 4
- lessons: 9, 10, 15, 20, 47
## Gist
An agent is a separate user class with its own limits (context, tokens), so a tool interface needs its own design. Four lessons: measure tokens per successful outcome, turn errors into recovery playbooks, audit tool descriptions for intent, and never trade trust for convenience. Every fix moves a trade-off; none removes it.
## Ideas the course can use
- Agents and humans share the goal but have different bottlenecks: humans need visual layout, agents run out of context. Give the agent a semantic summary, not the 50,000-line trace. "Point it at the right sentence, not the whole book." (→ lesson 15, → lesson 9)
- Tokens per successful outcome: the fuel efficiency of an interface. Cost alone is useless if the task fails; compare only within one task class. (→ lesson 47)
- Token burn from three sides: hide niche tools behind flags, a slim mode with three tools (fewer tools, more turns, some jobs impossible), and a command line so the model chains commands and post-processing happens off-model. (→ lesson 9, → lesson 15)
- Error recovery as a spectrum: a useful error message (one added sentence let the agent self-heal), proactive detours that counter training habits, diagnostic playbooks as a skill. (→ lesson 9, → lesson 13)
- One monolithic tool failed; 25 tools moved the problem to discovery. "The trade-off shifts, it does not disappear." Same for skills: too many and agents call them when they should not. (→ lesson 9, → lesson 13)
- Friction by design: a user asked for "remember my choice" on a consent prompt; they refused, because the local agent has all three legs of the lethal trifecta. Three tiers: local with a human, CI in a separated environment, full internet (allow-list, injection defences). (→ lesson 20, → lesson 19)
## Evidence and numbers
- "97% of MCP tool descriptions have quality smells" [00:15:57] (fact candidate: tool description quality; cites a paper, check the source)
- Trace file "50,000 lines of JSON", blew through the window [00:04:02] (illustration)
- Slim mode exposes three tools [00:11:16]; the monolith became 25 tools [00:15:57]
## Against the course
- Lesson 19 (approval fatigue) treats prompts as a cost to cut; here a prompt is kept on purpose, because remembering the choice removes the trust boundary. Nuance worth adding.
## Usable material
- DIAGNOSIS: the agent loads a multi-megabyte trace, the answer is nonsense; first wrong point is the tool that returned raw data.
- Prediction: "Users ask to stop clicking allow. Remember the choice?" Options with the trifecta as the reason.
- Lever: number of exposed tools vs turns taken and tasks impossible.
- Non-code: a finance agent that gets the whole ledger instead of a summary of the account asked about.
