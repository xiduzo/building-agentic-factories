# Agents Without Code: Skills, YAML, and Filesystems Replaced Python — Philipp Schmid, Google DeepMind
- id: fjF8EKnxKCU · url: https://www.youtube.com/watch?v=fjF8EKnxKCU · date: n/a (not in meta) · minutes: 18
- speaker / org: Philipp Schmid, Google DeepMind
- substance: 4
- lessons: 13, 9, 10, 22, 18
## Gist
He builds one pull-request reviewer three times and deletes code each time. Version one is a hand-written loop with tool definitions. Version two uses a framework that writes the loop and the schemas, but you still write the tools. Version three is a folder with an instruction file and a small setup script: the agent runs in a hosted sandbox with a command line and files, and picks the tools itself. The takeaway: with better models, remove orchestration code; own the instructions, the workflows and the evals.
## Ideas the course can use
- Three stages: you write the loop and the tools; a framework writes the loop; the agent gets a general computer (shell, files) and a short instruction file. The set of fixed tools shrinks to a few general ones. (→ lesson 9, → lesson 10)
- With fixed tools the agent says "I cannot do this" outside them; with a shell and the web it answers a weather question with a search. More general power, so more need for limits. (→ lesson 9, → lesson 18)
- Extend by adding files, not code: a skill file plus a command-line tool replaces a function, a schema and a deploy. (→ lesson 13, → lesson 14)
- Conversation as a timeline of steps (user input, reasoning, tool call, tool result), not turns that abuse the user role. (→ lesson 3, → lesson 11)
- Credentials stay outside: a proxy adds the real token only for the domains you named; the agent never sees it. Blank list means no network. (→ lesson 22, → lesson 20)
- Memory and hand-off as files: the agent writes notes and preferences to a file to reuse in a later session; a long session can hand a side task to a file. (→ lesson 16)
- Compaction managed by the service; what remains yours: instructions, skills, evals. (→ lesson 16, → lesson 31)
- "Build to delete": if your harness gets more complex as the model improves, you are probably over-engineering it. (→ lesson 9, → lesson 12)
## Evidence and numbers
- "replaced roughly 12,000 lines of TypeScript with a 200 lines agent files" (a code editor company, git work trees) [00:15:27] (second-hand claim from another talk; fact candidate only if sourced)
- "removed 80% of their tools" for "fewer steps, faster responses, better accuracy" (a web platform) [00:15:37] (second-hand; no figures); harness rebuilt five times in six months (a task-agent product) and three times a year (a research agent) (second-hand)
- Product details (hosted agent API, price, free tier) are vendor facts that age.
## Against the course
- Lesson 9 on tools an agent cannot misuse: the trend here is fewer, more general tools, which makes it harder to stop misuse by the tool design alone and moves the guard to the sandbox and credentials (lessons 18, 22). Worth a line in lesson 9.
- Vendor pitch for the hosted sandbox; the speaker says "own the evals" without showing any.
## Usable material
- Prediction: a fixed-tool agent and a shell agent get the same unknown request; which one answers, which one can do harm?
- Lever: how many fixed tools to keep (the more, the more control and the more code).
- Diagnosis: an agent with credentials in its environment leaks them; find the step where the secret was ever visible to it.
- Explanation prompt: why does a better model mean less harness code?
