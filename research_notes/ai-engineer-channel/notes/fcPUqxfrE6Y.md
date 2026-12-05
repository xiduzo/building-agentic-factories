# Why the Best AI Agents Are Built Without Frameworks (Primitives over Frameworks) — Ahmad Awais, CHAI
- id: fcPUqxfrE6Y · url: https://www.youtube.com/watch?v=fcPUqxfrE6Y · date: n/a (not in meta; talk says "May 30th") · minutes: 27
- speaker / org: Ahmad Awais, CHAI / Langbase
- substance: 2 (vendor demo, but a clean tour of the five workflow patterns)
- lessons: 6, 8
## Gist
Production agents are built from small primitives (memory, threads, tools, parser, chunker), not from a framework. He claims frameworks are bloated and slow, and that an LLM that improves would leave you stuck in the framework's abstraction. He walks through the patterns of augmented LLM, prompt chain, router, parallel, orchestrator-worker and evaluator-optimizer, each as plain code. Much of the talk sells his own platform.
## Ideas the course can use
- Primitive list for one agent: model, tools, a thread (conversation and scratch pad), long-term memory (searchable store). The "augmented LLM" is the base part. (→ lesson 6)
- Router: one model call picks which specialist to run next and answers in a strict format; specialists may use different models. (→ lesson 8)
- Orchestrator-worker: one agent plans subtasks, workers do them in parallel, another agent merges. His example: blog post split into five sections plus a merge. "This is exactly what a deep research agent architecture looks like." (→ lesson 8; → NEW: fan-out and merge)
- Evaluator-optimizer: a generator writes, a judge accepts or returns specific feedback, the generator tries again. Judge should be the strongest model you can afford. (→ lesson 7)
- Reason to keep patterns thin: when models improve at running worker agents, a rigid abstraction is hard to leave. (→ lesson 8)
## Evidence and numbers
- "all these AI agents in production are actually not built on top of any AI frameworks" [00:00:51] (unsupported claim; do not use as a fact)
- "Amazon S3 is a primitive" as analogy for small building blocks [00:01:50] (analogy only)
- Orchestrator example "like what like 90 lines of code" [00:19:10] (shows the pattern is small)
## Against the course
- Lesson 8 says use fixed steps when you can; he gives no rule for when to pick an agent over a flow. Nothing contradicts, but he never says when not to use a pattern.
## Usable material
- Prediction: "A router picks an agent for 'why are days shorter in winter'. Which specialist: summary, reasoning, coding?" (reasoning).
- Non-code: marketing copy, email triage (spam check then draft reply), receipt check with a second reader as fallback.
- Explanation prompt: why does the evaluator's feedback need to be specific for the second try to improve?
