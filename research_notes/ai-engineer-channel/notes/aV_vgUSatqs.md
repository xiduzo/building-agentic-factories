# Burn Your Flags: Interactive CLIs for Agents — Mark Lummus & Navinkumar Patil, PayPal
- id: aV_vgUSatqs · url: https://www.youtube.com/watch?v=aV_vgUSatqs · date: unknown (meta has no date) · minutes: 54
- speaker / org: Mark Lummus (head of developer tools) and Navinkumar Patil (tech lead, developer tools), PayPal
- substance: 2 (a workshop and contest; a few general tool-design points in the opening and the ideas round, the rest is logistics)
- lessons: 9
## Gist
A workshop where attendees made a coffee-ordering command-line tool work for an agent, with a leaderboard and a prize. The opening argues that an interactive terminal prompt can fail "quietly" when an agent runs it, and that adding flags is not enough when later questions depend on earlier answers. Hints: use a terminal multiplexer, add a machine-readable side channel, and inject context. The winners used an agent to build a deterministic solver.
## Ideas the course can use
- Silent failure: the human sees a question with arrow-key choices; the agent "sees a redraw loop, not a question", and the harness loses the interface state; "No errors, no nothing" [00:02:57, 00:04:19]. Failure with no error message is a diagnosis shape. (→ lesson 9)
- Treat agent-readiness like accessibility: "the same discipline with a new reader" [00:06:15]. Do not assume agents and humans have the same abilities. (→ lesson 9; → lesson 46 agent-ready workspace)
- A side channel is to a CLI what a REST API is to a web page: the person gets a visual interface, the agent gets structured input and output [00:28:43]. The tool should say what it expects as data (fields, sizes, defaults) in machine-readable form. (→ lesson 9)
- Same tool, two readers: people get one question at a time; an agent can take everything in one input file. "Context injection": tell the agent what it must ask the user, for example stock is low and which backup to offer. (→ lesson 9; → lesson 36 the agent asks a person)
- Keep the tool deterministic: "the LLM is the non-deterministic player here"; a tool should be "a small sharp instrument" that returns the same answer to the same command, so do not build an agent into a tool that another agent calls [00:42:16]. (→ lesson 9; → lesson 8)
- Help text matters because "every AI agent ... relies on the help command" before using a command. (→ lesson 9)
- The audience result: "let your agent figure it out for you". The winner had an agent build a deterministic solver; another entrant said they know no coding and used a coding agent. (→ lesson 46)
## Evidence and numbers
- Contest scored accuracy first, then speed; a winning run was reported at "29 milliseconds" by one participant who guessed network distance explained it [00:48:03]. The benchmark was admitted to be easy to game ("a deterministic parser ... defeats the spirit of this challenge"). Not evidence of anything general.
- Organizers asked for a mid-tier model (fast and cheap) because high-end models could brute-force it, citing token budgets. No data given.
- The speakers say they are "early enough in the journey" that these are "good ideas", not best practices.
## Against the course
- None found. Lesson 9 is about tool shape; this adds the interactive-prompt failure, which it does not cover.
## Usable material
- DIAGNOSIS: an agent runs a tool that opens an arrow-key menu; nothing errors; the task never finishes. First wrong part: the tool call into an interface the agent cannot read.
- Prediction: "Your tool asks a follow-up question that depends on the first answer. Which design lets an agent finish unattended?" (a structured input with the answers, or a side channel)
- Non-code: any form or approval screen that a person clicks through and an agent cannot see.
- Explanation prompt: why is a deterministic tool a better partner for a non-deterministic agent?
