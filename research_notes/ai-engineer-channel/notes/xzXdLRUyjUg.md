# Lets Build An Agent from Scratch — Kam Lasater
- id: xzXdLRUyjUg · url: https://www.youtube.com/watch?v=xzXdLRUyjUg · date: n/a (not in meta) · minutes: 19
- speaker / org: Kam Lasater (independent; says his firm builds agents for customers)
- substance: 3 (a clear build-up of an agent, step by step, but it is code-heavy)
- lessons: 6
## Gist
He builds an agent in small steps and says to run and break the code: a model call, then a judge that decides if the answer is complete, then one tool, then parallel tools, then a to-do list for planning. The point is that each added part makes the system feel less deterministic and more like an agent.
## Ideas the course can use
- Definition: "LLM, memory, planning, tools and a while loop"; memory is read and write; the loop is a condition plus repeating. [00:01:14] (→ lesson 6)
- Build order: call, judge, tool, parallel tools, plan. Each step adds one capability. (→ lesson 6)
- A judge model as a "strict critic" asks "is this a full answer?" and returns a strict done/not-done. Later the judge becomes a tool, so the model asks for the check itself. [00:14:35] (→ lesson 7)
- Tools are best seen as text in, text out. [00:09:17] (→ lesson 9)
- A to-do list is both memory and plan; the model adds, ticks and checks it. (→ lesson 35)
- Failure mode: a model can loop forever calling tools; hosts add a cap on loops. He jokes the loop "you're drunk, go home". [00:11:09] (→ lesson 6)
- A tool call fails when a parameter is outside the allowed values (a location string). (→ lesson 9)
## Evidence and numbers
- none that are checkable.
## Against the course
- none found. He lets the model call the judge itself; lesson 7 asks who says done, so this is a variant (model-chosen check) the lesson may name.
## Usable material
- Non-code tasks he runs: shopping for a hoodie near a square; planning a date night with timed slots.
- Explanation prompt: why does the planned run feel more like an agent than the plain tool run?
