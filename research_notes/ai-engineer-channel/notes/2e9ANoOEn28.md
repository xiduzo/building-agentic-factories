# What if the harness mattered more than the model? - Aditya Bhargava, Etsy
- id: 2e9ANoOEn28 · url: https://www.youtube.com/watch?v=2e9ANoOEn28 · date: unknown (AI Engineer, 2026) · minutes: 32
- speaker / org: Aditya Bhargava, staff engineer at Etsy (the talk presents his own open-source agent language)
- substance: 3
- lessons: 24, 18, 19, 17, 4
## Gist
He argues the harness may matter more than the model, so the community should build harnesses good enough to run weaker, local models. Evidence: a harness benchmark where the same model scored from 52.4% to 76.2% depending only on the harness. The rest is a demo that improves one coding agent step by step: tools, safe tools, no-approval safety, a test loop, sub-agents, and prompt optimisation. Language-level features are his product pitch.
## Ideas the course can use
- Same model, different harness: more than a 20-point swing, and weaker models gain more from a good harness. (→ 24, → 4)
- A ladder for one harness, each step fixing the last: model alone (cannot read the file), tools (unsafe), approval on every risky call (safe but slow), narrowed tools (safe and fast), test loop (confirms the fix), sub-agents, measured optimisation. (→ 18, → 19, → 26)
- Lock a tool argument outside the model: the read tool is fixed to one folder, the model never sees that argument. Constrains capability without asking a person each time. Same idea as binding a user id in a tool. (→ 9, → 19, → 21)
- Tools that mutate or read sensitive data pause for approval by default; the default is the safe one. (→ 21)
- Reason, act, observe, repeat until the tests pass: the fix is real only once the agent ran the test and saw it pass. (→ 6, → 26)
- Sub-agents as tools keep the top agent's tool list short; too many unrelated tools make the agent pick wrongly. (→ 17, → 15)
- Optimise prompts against a goal and a measured baseline instead of trial and error. (→ 51)
## Evidence and numbers
- "scores range from 52.4% to 76.2% ... more than a 20-point difference, and only the harness changed" (106-task harness benchmark) [00:02:08] (fact candidate: harness matters; needs the paper as source)
- "for weaker models the harness matters more" [00:02:08]
- Demo optimiser baseline objective 0.2, goal reached on the first iteration [00:27:22] (demo only)
## Against the course
- Lesson 4 / 24 lean on "model is one dial"; this supports it. His wish for local, open models is a stance, not evidence. The "language-level support" claim is untested.
## Usable material
- Prediction ladder: which change makes the agent safe but still autonomous? (approve each call, narrow the tool, test loop).
- Explanation prompt: why is a read tool locked to one folder safer than asking the person each time?
- No failure story; code demo of a single bug fix.
