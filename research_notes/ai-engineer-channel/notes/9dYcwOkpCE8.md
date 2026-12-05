# How We Solved Agent Building — Andrew Qu, Vercel
- id: 9dYcwOkpCE8 · url: https://www.youtube.com/watch?v=9dYcwOkpCE8 · date: unknown (meta has no date) · minutes: 18
- speaker / org: Andrew Qu, Chief of Software, Vercel
- substance: 4 (a three-version case history with evals; ends in a framework pitch)
- lessons: 8, 17, 39 (also relevant to the module on skills and memory)
## Gist
Vercel built an internal data agent ("d0") so the data team stopped writing queries all day. Three designs in turn: one mega prompt, a chain of narrowly scoped agents, then one agent that manages its own state. All three scored badly with real users. The fourth, a plain file system plus bash and a few tools, doubled the eval score. Recurring questions were then distilled into skills. The talk ends with a pitch for the speaker's own framework.
## Ideas the course can use
- Version history as a design-evolution story: mega prompt, chain of scoped agents (each gets only a summary of the last), one agent that holds all context and manages its own state. The speaker says the chain hit "walls" because the next agent gets only a summary. (→ lesson 39, handoff loses things; → lesson 8)
- Giving the agent a file system and a small, familiar tool set (list, read, run bash) beat hand-built prescriptive tools: "it was just a file system" [00:08:06]. (→ lesson 9; → NEW: files as the agent's working memory)
- A recurring job distills the most recent queries into skills, because "there's only so many ways you can do an aggregation" [00:10:14]; a new run no longer starts from nothing. (→ NEW: factory that learns, queries become reusable skills)
- Company-specific knowledge is what makes the agent good; off-the-shelf vertical agents were "good to try" but lacked it. (→ NEW: context is the moat)
- The work was not code: data questions from marketing, sales, finance, legal. Legal contract first red line and marketing retros are named as agents. (→ non-code example)
## Evidence and numbers
- "nailing 30% of our evals" yet users said "it was awful" [00:07:21] (fact candidate: offline eval score can mislead; real questions differ from the eval set)
- "the eval score basically doubled" after the file-system agent [00:09:32] (fact candidate: tool/context design beat orchestration)
- "roughly 100 skills" distilled from "thousands of queries a day" [00:10:14]
- "20 roughly decently PMF agents" inside the company [00:16:03]
## Against the course
- Lesson 39 and lesson 17 present planners and isolated workers as the answer to wide jobs. Here the chain of scoped agents lost to one agent with full context. Not a contradiction (the job is one question, not separate pieces), but it supports lesson 39's "one writer is the safe default".
## Usable material
- Diagnosis idea: a chain of scoped agents where the SQL agent gets only a summary; the work first goes wrong at the first handoff that drops a join pattern. (Inferred from his remark on summaries; he gives no single incident.)
- Prediction: "Eval says 30%, trusted users say awful. Why?" Options: eval set misses real questions (speaker's answer).
- Explanation prompt: why did giving the agent files beat giving it tools?
