# To the moon! Navigating deep context in legacy code with Augment Agent — Forrest Brazeal, Matt Ball
- id: 6NIr_cYPglk · url: https://www.youtube.com/watch?v=6NIr_cYPglk · date: 2025-12 (approx) · minutes: 15
- speaker / org: Forrest Brazeal (partner) and Matt Ball (solutions architect), Augment Code
- substance: 2 (product demo on the 1969 guidance-computer source; a few general habits)
- lessons: 15, 46
## Gist
A demo of a coding agent on a very old assembly codebase: ask what an alarm code means, then have the agent write a Python version of a landing routine until a given simulator passes. The general advice at the end is a three-step habit for legacy code: understand first, write tests that fix the behaviour, then convert in small modules.
## Ideas the course can use
- Legacy-code habit: (1) ask the agent what the code does and which conventions it follows; (2) say what you expect it to do, then have the agent write tests for that; (3) convert small modules and rerun the same tests. (→ 46)
- "Run X until it succeeds, do not change X": a fixed checker the agent may not edit is the stop condition. A listener points out this is test-first work: agents iterate well when they can check their own result. (→ 46, 44)
- Hand-off needs a human check: the agent could not decide whether priority level zero was highest or lowest, "you could convince it either way". Read that part yourself. (→ NEW: where agents guess on ambiguous legacy conventions)
- Mode choice: chat for one question at a time; agent mode to run tools without asking; remote agents to run in the background in parallel. (→ 19 approval, 46)
- A grep for an alarm number does not tell you what the alarm means; the answer needed the code plus outside documents. (→ 15)
## Evidence and numbers
- Speaker claims the agent answered "what does alarm 1202 mean" in about 30 seconds, work that "would have taken me more than" that [00:07:08] (anecdote).
- Vendor claims about "two years" building a context engine [00:01:30] (marketing; no use).
## Against the course
- None found. In auto mode the agent ran terminal commands without asking; the talk treats this as a plus. Lesson 19 on approval fatigue frames it as a risk to weigh.
## Usable material
- Non-code analogue: a finance team inherits a spreadsheet model with no documentation; write the expected outputs first, then re-create it module by module and compare.
- Diagnosis clue: an agent confidently writes a rule about "priority zero" in the wrong direction; the figure shows the claim sits in a note with no test behind it.
