# HTML Is All Agents Need — James Russo, HeyGen
- id: Cz4v1WHVyZc · url: https://www.youtube.com/watch?v=Cz4v1WHVyZc · date: unknown (not in meta) · minutes: 15
- speaker / org: James Russo, tech lead of an open-source HTML-to-video framework, HeyGen
- substance: 3
- lessons: 4, 13, 27
## Gist
He argues agents make better video when they write in the format they know best (web pages) instead of a new format built for the tool. The thinnest wrapper won: plain HTML with a few timing attributes. A fixed clock rendered frame by frame makes the result repeatable. Their skill teaches taste, not syntax.
## Ideas the course can use
- Use an output shape the model already knows; a new DSL or custom JSON "is not their native tongue" and costs quality. (→ lesson 4)
- The thinnest wrapper won over bigger prompts, more context and more skills: test thin before adding layers. (→ lesson 24)
- A skill should teach judgement (what makes a good video), not the format the model already knows. (→ lesson 13, 14)
- Make a non-deterministic thing repeatable by controlling the one variable (freeze the clock, seek each frame, wait for load), then take the shot. A station between agent steps. (→ lesson 44)
- Single-shot gives a decent floor; great output needs storyboard, steps, and a human editing the last mile. (→ lesson 27)
- Work with no pass or fail: video quality is judged by taste; they say models "still aren't good at creative work" and they build a benchmark for it. (→ lesson 27)
## Evidence and numbers
- "the thinnest wrapper ultimately won" after trying bigger prompts and skills [00:05:42] (claim; vendor)
- Used a small model as the design partner: if it can author the format, larger ones can [00:05:24]
- "1.3 million videos ... in the last 90 days", 267,000 creators, 15,000 a day [00:12:42] (vendor numbers; not fact-grade)
- "the models still aren't good at creative work" [00:13:28]
## Against the course
- Lesson 4 favours structured output (a schema). Here free-form HTML beats a custom JSON shape. Nuance: schema helps when a program reads the output; native format helps when the model makes a creative artifact.
## Usable material
- Prediction: for an agent that makes slides, which input wins: a custom JSON layout language or plain web markup?
- Non-code: video, a launch post, a report layout as the output.
- Explanation prompt: why teach the agent taste instead of the syntax?
- Product pitch is strong; treat numbers as vendor claims.
