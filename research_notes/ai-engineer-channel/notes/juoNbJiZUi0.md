# LLM codegen fails and how to stop 'em — Danilo Campos, PostHog
- id: juoNbJiZUi0 · url: https://www.youtube.com/watch?v=juoNbJiZUi0 · date: unknown (not in meta) · minutes: 19
- speaker / org: Danilo Campos, PostHog (builds an installer agent)
- substance: 4
- lessons: 28, 30 (also 2, 18, 25)
## Gist
He lists why an autonomous code agent that runs on strangers' machines goes wrong: the model's knowledge is old, its design choices are odd, it finds too many paths, the author's own instructions contradict, and it may touch secrets. Each has a plain fix: feed fresh text, give a thin model example, guide step by step, ask the agent what went wrong, and lock down tools. He argues prose now holds the value and code is a depreciating asset.
## Ideas the course can use
- Model rot: the model is a snapshot of the world months ago, so give it fresh reference text at run time. (→ lesson 2, 25)
- "Model airplane": a thin sample project of the right shape (login works for anything) so the agent copies the pattern, cheap in tokens. A worked example as spec. (→ lesson 25, → NEW: examples beat rules)
- Breadcrumbs: do not state the whole goal up front; reveal it step by step (find the valuable files, list events, then implement). Reduces improvisation and support burden at scale. (→ lesson 25)
- Ask the agent at the end of each run: "what could we have done better to set you up?" Found a missing tool, contradictory directives, JavaScript advice in a Python project. (→ lesson 31, → lesson 24)
- Humans are the biggest threat to outcomes: the author's own prompts drift and contradict. (→ lesson 24)
- Least privilege on secrets: no read of env files; a tool that only checks a key exists and writes a key. (→ lesson 18, 21)
- Do not over-constrain: an agent "is an octopus"; limit only the dangerous parts. (→ lesson 18)
## Evidence and numbers
- "15,000 people every single month run this wizard" [00:01:07] (fact candidate: scale of an agent in production; the description says 5,000+, so the numbers disagree).
- "90% markdown files, 8% tools for delivering and processing markdown files" [00:15:27] (illustration of where an agent's value sits).
- Hundreds of runs with a missing tool before the exit question found it [00:10:48].
## Against the course
- Lesson 28/30 stress checks and reviewers; this talk puts more weight on prevention by context and examples than on a check after the fact.
## Usable material
- Diagnosis: instructions name a tool the server does not have; hundreds of runs fail quietly. Find the first wrong part (the instruction).
- Non-code: a "model airplane" for a campaign brief or a report template with fake figures.
- Prediction: reveal the whole goal at once vs breadcrumbs: which gives more varied results at scale?
