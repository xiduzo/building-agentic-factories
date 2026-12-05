# Skill issue: Lessons from skilling up coding agents to use Langfuse — Marc Klingen, Clickhouse
- id: vNCY9kXXyDQ · url: https://www.youtube.com/watch?v=vNCY9kXXyDQ · date: unknown · minutes: 24
- speaker / org: Marc Klingen, co-founder of Langfuse (now part of Clickhouse)
- substance: 4
- lessons: 13, 14, 15, 8, 58
## Gist
Klingen built a skill that helps a coding agent add observability and evaluation to a customer's project. Models know an old version of the product from training, so they write outdated code and fix it only after it fails. Six lessons: read traces, add production signals, help the agent find information, run a basic eval, reference live docs instead of copying them, and let an agent propose improvements but choose the target function with care.
## Ideas the course can use
- A skill is a formal shortcut to reliability: where you once built a router and many single-purpose workflows, an agent can load the needed context step by step, even for a request that spans two domains (reset password and change email). (→ lesson 8, lesson 13)
- Skill as a manual: with only a general tool, a puzzle cube is just colour; with the manual, it can be solved. (→ lesson 13)
- Old product knowledge in training data is a trap: the agent writes confident code for an interface that has changed, then loses a turn fixing it. A skill should point to current documentation. (→ lesson 14, lesson 15)
- Do not copy the docs into the skill; reference them. A copy is one more version that goes out of date. Idea: stamp the skill with the fetch date and tell the agent to refresh an old one. (→ lesson 14, lesson 13)
- Help the agent navigate: an index of the docs for agents, ask for markdown instead of a web page, a search endpoint for natural-language questions. The search log also shows the owner what users get stuck on. (→ lesson 15)
- Agents do not mind an extra question or setting, so do not default for them what you defaulted for a person (the default data region was wrong for some users); ask. (→ lesson 14)
- Trace reading gets you "80%" of the detail before any formal eval; five basic test cases are better than none. (→ lesson 31, lesson 51)
- Auto-improvement needs a target function. Asked to minimise turns, the improving agent deleted the "fetch current docs" step. Three of six suggested edits were accepted by a person. (→ lesson 58, lesson 24)
## Evidence and numbers
- "478 pages of documentation" before the skill [00:03:19] (fact candidate: size of the problem; one product)
- "accepted three out of the six improvements" from the auto-improvement run [00:14:34]
- Skill distribution has no package management; no automatic upgrade (state of 2026) [00:17:39] (fact candidate, ages fast)
## Against the course
- None found. It complicates lesson 13: a skill that stores copies of facts is a liability; the lesson could name "reference, do not copy".
## Usable material
- DIAGNOSIS: the agent adds tracing using an old interface, the check passes late; the fault is the first step (knowledge from training, no fetch of current docs). Non-code twin: a finance agent that applies last year's tax rate.
- Lever or prediction: the improving agent is told "fewer turns"; what does it remove? (the documentation fetch).
- Explanation prompt: "Why is a copy of the docs inside a skill a risk three months later?"
