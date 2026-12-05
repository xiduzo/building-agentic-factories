# What Does an AI Engineer Do Now? - Aparna Dhinakaran, Arize AI
- id: ImnZ7s68jw8 · url: https://www.youtube.com/watch?v=ImnZ7s68jw8 · date: unknown · minutes: 15
- speaker / org: Aparna Dhinakaran, Arize AI
- substance: 3 (design of an always-on agent run, and "evaluate the evaluators")
- lessons: 53, 51
## Gist
The AI engineer no longer writes the feature; the AI engineer builds the loop that builds, evaluates, ships and monitors it. She shows her company's always-on agent that reads traces, remembers issues, and opens pull requests, and what keeps such an agent safe: a trigger, a throw-away sandbox with one proxy, durable memory outside the sandbox, and evals checked against human judgment.
## Ideas the course can use
- Shift of the role: from writing a feature to building the loop; from reading the diff to setting up agents and evals that review non-deterministic work; from reading telemetry to making it readable for agents. (→ 53)
- One run of an always-on agent: trigger (schedule, event, metric) wakes it; a sandbox is built with the traces, repo and keys; one proxy is the only way in and out; everything is traced; findings go to memory outside the sandbox; sandbox, keys and repo access are torn down. (→ 22, 52)
- Durable run: state lives outside the sandbox, so a failed sandbox or harness resumes at the failed step, not from the start. (→ 22, 40 style lessons on state)
- Remember what you saw: an issue that looked minor can become critical as more data arrives, so the agent keeps a history. (→ NEW: memory of past findings in a watcher agent)
- "Evaluate the evaluators": build golden data sets, run the judge against human answers, ship the judge only when they agree. (→ 51)
- Trace the coding agents too, not only the product. (→ 53)
- Run the same agent on several models to compare quality and cost. (→ 47)
## Evidence and numbers
- Quoting a public post: "6 billion plus" users touched an LLM, "20 million" professionals, about "5,000" run thousands of agents [00:00:52] (second-hand; fact candidate only with source).
- The agent is configured to run "every 3 hours, 6 hours" [00:05:11] (example).
## Against the course
- None found. It backs 51 (judge alignment). Note it is a vendor of the observability product; the loop shown feeds that product.
## Usable material
- Non-code: a weekly "watcher" that reads support tickets and opens a proposed fix to a macro; it must remember past tickets or it reports the same issue again.
- Explanation prompt: why must the memory live outside the sandbox that is destroyed after each run?
- No failure story.
