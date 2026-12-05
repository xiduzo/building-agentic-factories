# Ship it! Building Production Ready Agents — Mike Chambers, AWS
- id: HT4l0DeP69I · url: https://www.youtube.com/watch?v=HT4l0DeP69I · date: 2025-12 (approx) · minutes: 19
- speaker / org: Mike Chambers, developer advocate, AWS
- substance: 2 (a console walk-through of one cloud product; the anatomy list is the only general part)
- lessons: 18, 45 (weak fit)
## Gist
A tiny agent that rolls a dice runs first on a laptop with a small local model, then is rebuilt in a managed cloud service by filling in a form: a model, instructions, a group of tools, and a function that runs each tool. The point is that the loop and history are handled for you.
## Ideas the course can use
- Minimum anatomy of an agent: a model, a prompt (why it exists and what it can do), a loop (read input, use a tool, judge whether it answered, maybe again; "nothing much more than a while statement"), history, tools. (→ 4, 5)
- History is more than "remember yesterday": inside one run, the agent needs the record of what it has already done to choose the next step. (→ 16)
- Tool descriptions are read by the model, so writing them is "a new paradigm of programming" in plain words: name, description, parameter types, "required". (→ 10)
- A managed version label (alias) lets you publish and roll out agent versions like software. (→ 45)
- Examples in the prompt help a small model use tools. (→ 7)
## Evidence and numbers
- Over 370,000 people took an introductory course he helped build [00:00:48] (self-promotion; not usable).
## Against the course
- None found. Production-ready here means "hosted and scaled"; nothing on guardrails, approval or crash recovery, so it does not inform lesson 18 or 45 in substance.
## Usable material
- None for diagnosis. A non-code analogy is possible: a games-master agent with a dice tool shows why a random step should be a tool, not model text (the model cannot roll fairly).
