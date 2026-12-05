# How Claude Code Works - Jared Zoneraich, PromptLayer
- id: RFKCzGlAU6Q · url: https://www.youtube.com/watch?v=RFKCzGlAU6Q · date: unknown (not in meta.json) · minutes: 66
- speaker / org: Jared Zoneraich, PromptLayer (founder); not affiliated with the tool's maker; based on public leaks and his own research
- substance: 4 (clear, general design stance with a few concrete patterns)
- lessons: 5, 6, 17
## Gist
Coding agents got good because the design is simple: a few tools, one loop, and a better model, with little scaffolding around them. He argues you should lean on the model to explore, keep tools few and rigorous, and manage context as the main enemy. He closes with how to test such agents and why different designs suit different jobs.
## Ideas the course can use
- The loop in plain words: while the model calls tools, run the tool, give the result back, repeat; when there are no calls, ask the user. [00:11:38] (→ lesson 5)
- "Give it tools and get out of the way"; less scaffolding, more model. Do not build around today's model flaws. [00:07:01] (→ lesson 5)
- Few tools that copy human actions: read (with a size limit), search, edit by diff, bash, web, to-do, task. Bash works because training data is full of it. [00:15:51] (→ lesson 6)
- Edit by diff, not rewrite: like marking a paper with a red line instead of rewriting the essay; fewer mistakes, less context. (→ lesson 6)
- A to-do list is structured but not enforced by code; it forces a plan, lets work resume after a crash, and shows the user progress. [00:18:10] (→ lesson 17)
- Sub-agents with their own context that return only a result; the main agent writes the sub-agent's prompt. [00:29:06] (→ lesson 6)
- Skills as an extendable system prompt: load extra context only when a task needs it. Audience reports the agent often does not pick them unprompted. (→ lesson 6)
- Replace a web of classifier branches (the old support-agent DAG) with a loop; give up some guarantees but gain ease and quality. Mix: structured tools for fixed outputs, free exploration for research. [00:22:15] (→ lesson 17)
- Test agents: end-to-end, point-in-time, or back test on saved history; "agent smell" metrics (tool calls, retries, time). Tools tested like functions. [00:49:50] (→ lesson 17; → NEW: testing an agent)
- Hand-off (start a fresh thread with needed facts) versus compaction. [00:46:02] (→ lesson 6)
- Permission and sandbox code is the most complex part; web fetch plus shell is an injection risk. [00:27:28] (→ lesson 6)
## Evidence and numbers
- Context compression at "92% it seems like something like that" [00:21:36] (fact candidate; hedged).
- "10x easier to develop... 10x more maintainable" without DAGs [00:23:06] (opinion, not a measurement).
- Rule at his firm: if a task takes under an hour with the tool, "just do it" [00:03:38].
## Against the course
- Lesson 17 (if it teaches fixed stages): he says fixed branching suits tasks with a fixed deliverable (travel plan output) but not open work; the course should say when each fits [00:58:38].
- He says benchmarks are "pretty useless" [00:48:49]; opinion only.
## Usable material
- Diagnosis: adding button labels to a site made a browsing agent worse, because it was told exact steps and got distracted [00:23:59].
- Failure story: teammates ran with full permissions and dropped local databases [00:27:37].
- Prediction: replace a 100-node routing graph with one loop; what gets better, what is lost (refund guarantee)?
- Non-code: a docs-update job reads daily commits and opens a PR, never merges [00:54:29].
