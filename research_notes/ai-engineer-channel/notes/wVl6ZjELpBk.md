# Future-Proof Coding Agents – Bill Chen & Brian Fioca, OpenAI
- id: wVl6ZjELpBk · url: https://www.youtube.com/watch?v=wVl6ZjELpBk · date: n/a · minutes: 17
- speaker / org: Bill Chen and Brian Fioca, OpenAI startups team
- substance: 3
- lessons: 5, 6
## Gist
A coding agent is interface plus model plus harness, and the harness (prompts, tools, loop, compaction, sandbox, permissions) is hard to keep up with new models. The talk pitches using the vendor's agent as a ready-made harness through an SDK so builders can focus on their product. Vendor pitch, with a few useful points on model habits.
## Ideas the course can use
- Three parts: interface, model, harness; harness = prompts and tools in a loop around the model. (→ lesson 5, 6)
- "Intelligence plus habit": training leaves habits (plan, look around, gather context, test at the end); prompt in the way the model expects. (→ lesson 5)
- Over-prompting harms: prompts written for another model ("read every file before an edit") made a newer model slow and worse; letting it use its own habits helped. They found out by asking the model what in the instructions slowed it. (→ lesson 5, 6)
- Harness work list: parallel tool calls, sandboxing, permissions, compaction timing and cache cost, tool protocol plumbing, image resolution. (→ lesson 6)
- Tool not seen in training may be used badly; align tools with how the model was trained. (→ lesson 6)
- Anything doable from a command line is in reach, not only code: file organising, CSV analysis. (→ lesson 6; non-code)
- Harness as a swappable abstraction layer vs "just a wrapper". (→ lesson 6)
## Evidence and numbers
- "dozens of trillions of tokens per week" (vendor claim, undated, do not use as a fact).
## Against the course
- none found; the "replace the harness, not rebuild" claim is a vendor position.
## Usable material
- Diagnosis: team pastes old model's prompts into a new model; new model slows down. First wrong point: stale instructions.
- Prediction: "Remove half of an old prompt: does quality fall?"
