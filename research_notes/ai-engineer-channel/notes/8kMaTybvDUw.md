# 12-Factor Agents: Patterns of reliable LLM applications — Dex Horthy, HumanLayer
- id: 8kMaTybvDUw · url: https://www.youtube.com/watch?v=8kMaTybvDUw · date: unknown (2025) · minutes: 17
- speaker / org: Dex Horthy, HumanLayer
- substance: 5
- lessons: 6, 8, 12, 36
## Gist
After talking to 100+ builders, he found most production agents "weren't that agentic at all": they were mostly ordinary software with small agent parts. Reliability comes from owning your prompts, your context window, your control flow and your state, and from keeping agents small. His summary: agents are software; LLMs are stateless functions, so everything is context engineering.
## Ideas the course can use
- An agent is a prompt, a switch on the model's output, a context window you build, and a loop with an exit. Own each piece. (→ 6)
- Tool use is "just JSON and code": the model emits a structure, deterministic code acts. No magic. (→ 5)
- Own control flow: a mostly fixed pipeline with small agent loops of "three to ten steps" inside; hand back to fixed code after. Deploy example: CI is code, the model handles "deploy this", a human can redirect. (→ 8)
- Pause and resume: store the context in a database, start a long tool, reload by state id, append the result; the agent does not know it waited. (→ 36)
- Contact humans with tools: choose between "tool call" and "message to the human" at the first token; options like "I'm done", "I need clarification", "ask a manager". (→ 36)
- Errors in the window: on a bad call, clear old errors, summarise them, do not paste a stack trace; otherwise the agent spins and loses context. (→ 6, → 18)
- Long context hurts: fewer, better tokens give higher reliability even if the window is huge. (→ 11)
- Reach people where they are: email, Slack, SMS, not seven chat tabs. (→ 36)
- Not every problem needs an agent: a build agent took two hours of prompt detail when a script took 90 seconds. (→ 8)
## Evidence and numbers
- "you get it to like 70 80% ... enough to get the CEO excited" then stuck [00:00:40] (anecdote on the quality wall)
- "most production agents weren't that agentic at all" [00:01:53] (from "100 plus" conversations)
- "I could have written the bash script ... in about 90 seconds" [00:01:30]
- Repo reached "4,000 stars in like a month or two" [00:02:58] (not lesson material)
## Against the course
- Lesson 12 calls instruction files advice; he stresses owning every prompt token, which supports it. His "tool use is harmful" is a framing about hidden magic, not a safety claim.
## Usable material
- DIAGNOSIS: an agent spins after an API error; first wrong step is the raw error piled on the context.
- Prediction: when the model gets smarter, what should move out of fixed code? (he says boundary of what is reliable)
- Non-code: invoice processing with a human approval step and resume.
