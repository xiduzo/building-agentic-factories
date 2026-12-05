# Give Your Agent a Computer — Nico Albanese, Vercel
- id: wflNENRSUb4 · url: https://www.youtube.com/watch?v=wflNENRSUb4 · date: unknown (not in meta.json) · minutes: 69
- speaker / org: Nico Albanese, Vercel (AI SDK team)
- substance: 3 (a workshop; about 15 minutes of general ideas inside a long code walkthrough)
- lessons: 5, 22
## Gist
A hands-on build of an agent with three parts: a runtime (the loop and its context), tools, and a computer (a sandbox with a file system). The speaker says the file system changed how Vercel's agents behaved: they followed long tasks to the end and stayed on goal. He then shows memory as a plain file and an agent that saves repeat tasks as scripts.
## Ideas the course can use
- Three building blocks of an agent: a runtime that manages the loop and context, the tools, and a computer for saved state and code. [00:17:37] (→ lesson 5)
- Three kinds of tool: custom (you write it), provider-defined (the model was trained on it, e.g. a bash tool) and provider-executed (runs on the provider side, e.g. web search; ties you to one provider). [00:19:20] (→ lesson 5)
- A plan file as anchor: the agent writes its objective and plan to a file, then reads and ticks it off each step, so the goal does not sink in a long context. The file also leaves a record of the work. [00:28:29] (→ lesson 22; → NEW: plan file as a work record)
- Memory is a file with deterministic code that loads it into the instructions each run; a core file for every turn, other files for history. [00:57:27] (→ lesson 22)
- Context pruning has a cost: cutting early tool calls breaks the input cache. Alternatives: sub-agents that return a short summary, and a hand-off to a fresh thread. Summary compaction is lossy. [00:41:56] (→ lesson 22)
- Failure mode: an agent's early instruction ("do not do this") was lost after auto-compaction, and it deleted a whole inbox. [00:42:48] (→ lesson 22; → NEW: instructions lost in compaction)
- Instructions that conflict, or that name the unwanted behaviour, make a model follow them too literally ("pink elephant"). [01:00:20] (→ lesson 5)
- Code is the best place for a self-improving loop because compilers and checkers give feedback; the agent saves repeat tasks as scripts and lists them in memory. [01:03:45] (→ lesson 22)
- Run-time options per call (customer type decides the model) are structured inputs that change behaviour. [00:46:04] (→ lesson 5)
## Evidence and numbers
- "104 minutes... 316 tool calls, changed 29 files... only 32%" of the context window, with no compaction [00:40:07] (fact candidate: long single runs can fit in one window; speaker's own coding agent).
- "95% cache token read ratio" on that agent; later "90, 91%" on the shared system [00:43:43] (fact candidate: caching ratio when context is not rewritten).
- Support agent "pushed our customer support tickets down by like 90%" [00:28:29] (fact candidate; speaker's recollection, "I think").
- Sub-agent used 30,000 tokens, returned about 500, main thread about 7,000 [01:08:13] (fact candidate: sub-agent summary saves context).
- Background agent used by 23 people, 3.8 billion tokens in a month or two, about 350 PRs [01:07:43] (fact candidate; marketing figure).
## Against the course
- Lesson on compaction (22): speaker prefers no compaction and sub-agents, because summaries lose instructions and break the cache; with larger windows he says it is less of an issue. Check that the lesson does not present compaction as the default fix.
## Usable material
- Diagnosis: a user's "stop" or "do not delete" rule sits early in context; a big tool result triggers compaction; the rule is gone and the agent carries on. Fault point: the compaction step.
- Prediction: the agent has a plan file at the top of its run; after 200 steps does it stay on goal? (with and without the file).
- Non-code: a memory file for a campaign agent (brand voice, banned claims) loaded each run.
- Explanation prompt: why does saying "do not greet" make greeting more likely?
