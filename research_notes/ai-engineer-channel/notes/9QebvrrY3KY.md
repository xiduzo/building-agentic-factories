# Claude for Long-Horizon Tasks — Lance Martin, Anthropic
- id: 9QebvrrY3KY · url: https://www.youtube.com/watch?v=9QebvrrY3KY · date: not in metadata · minutes: 25
- speaker / org: Lance Martin, Anthropic
- substance: 4
- lessons: 33 (also 16, 30, 34, 36)
## Gist
Longer task horizons make asynchronous agents worth building, because short-horizon agents come back to the user too often. Martin names four themes: split the brain from the hands, use a separate verifier in a loop, let memory be written in-band and then consolidated offline, and move toward harnesses shared by a whole organisation.
## Ideas the course can use
- Window as light, product as window: what product shape makes sense depends on how long the agent can work alone. Chat and autocomplete suit minutes of work; async only works once runs last hours. (→ lesson 33, 32)
- The session as an append-only external object the model can query; compaction that keeps the original is non-destructive. (→ lesson 16, 33)
- A worker that grades itself in the same window gets odd artefacts and confabulation; put the verifier in a separate context with a goal or rubric, and loop until it passes. Do the steering in the environment, not in the human. (→ lesson 30, 34)
- Memory written in-band during a task can be wrong or only locally useful; an offline consolidation pass reads all traces and corrects it. (→ lesson 16, 58)
- Let the model structure its own memory; a prescribed memory schema made performance drop. A general substrate (files or a database) is enough. (→ lesson 16)
- Stronger models write memory that generalises ("how does this apply to later sessions") instead of listing facts. (→ lesson 16)
- Org-level harness: one agent with its own identity and credentials, not tied to one user, with shared context; new people get a configured harness on day one. Agents become proactive (alert me) and multi-user. (→ lesson 36, 46, NEW: shared agent vs personal agent)
- Long runs need more than a strong model: memory, security, prompt-injection resistance and loop architecture together. (→ lesson 33)
## Evidence and numbers
- Task horizon for earlier models "10 to 20 minutes", now "12 plus hour regime" for the top models, measured by METR [00:00:46, 00:19:49] (fact candidate, review soon).
- Game example: with raw in-band memory, "five out of five replicates" fell through the same trapdoor because of one wrong memory; with offline consolidation the error was corrected [00:14:12] (single anecdote).
- Benchmark loop task with 20 required iterations and a verifier outcome [00:08:25].
## Against the course
- Lesson 34 "simplest loop": the talk's loop is builder plus separate verifier, not one agent alone; fits lesson 30. Note the sibling talk (K0X9QDRkIdg) agrees on the log idea.
## Usable material
- Diagnosis (non-code): a wrong memory note ("exit is on the left") sends the agent into the same dead end every run; fault is the note, found only by reading traces.
- Prediction: with a wrong saved note, does run 2 improve, stay stuck, or repeat the error?
- Explanation prompt: why does the same window make a poor grader of its own work?
