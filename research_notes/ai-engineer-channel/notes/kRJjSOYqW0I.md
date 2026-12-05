# How to Test Your Agents on Real Tasks With Harbor - Xander Song, Arize AI
- id: kRJjSOYqW0I · url: https://www.youtube.com/watch?v=kRJjSOYqW0I · date: unknown · minutes: 56 (includes audience Q&A)
- speaker / org: Xander Song, engineer on Phoenix, Arize AI (a user of Harbor, not a maintainer)
- substance: 4
- lessons: 27, 31
## Gist
An open-source framework runs an agent on a realistic task in a fresh sandbox with real data, then a separate script (the verifier) checks what the agent left behind and writes a reward. Hold the task and the verifier fixed, change the agent (prompt, tools, skills, model), rerun, and you ship on evidence, not vibes. He shows one prompt change that cut tool calls while the reward stayed the same.
## Ideas the course can use
- A test case is a task in words, a clean world with real data, and a verifier. The verifier looks only at the end state in the world, not at how the agent got there, like an integration test that ignores the implementation. (→ 27)
- Because the verifier is decoupled, you can change the whole agent and keep the test, "refactor under green". Tests coupled to the tool names broke when a tool changed though the agent still worked. (→ 27, → 31)
- Run each task several times (trials) because agents vary; count pass if any of k tries pass ("pass at k"), per task and over the whole set. (→ 31)
- Oracle: a known-good solution run in place of the agent. It proves the data, world and verifiers work before you spend money on an agent. (→ 27)
- The verifier is kept out of the agent's reach while it runs, so it cannot cheat. (→ 27)
- A verifier may look at the path (did it use the SQL tool?) when the goal is a behaviour, not correctness. It is less robust to change. Choose purity for correctness tests. (→ 27)
- The unit under test is the whole bundle: model, tools, skills, prompts together. (→ 27)
- Real data is "the hard part", and the more realistic the better. (→ 27)
## Evidence and numbers
- "shipping based on evidence rather than vibes" [00:00:38] (framing)
- Isolated trials ran with "like 200 concurrent workers" on a sandbox provider [00:15:35] (fact candidate: trials are independent so they run in parallel)
- After one prompt change: GraphQL calls down, SQL calls up, tool count and turns down, reward the same; the speaker says the drops "understate the issue" because the data was small [00:38:01] (a before/after on a fixed task set)
- Questions and verifiers were drafted by a model, spot-checked, and trusted because they pass against the oracle [00:37:03] 
## Against the course
- none found. Nuance for a lesson that says "check the result, not the path": he shows a case where checking the path is the right test.
## Usable material
- Prediction: after a prompt change the reward is unchanged but tool calls drop; was it a fix or an optimisation? (optimisation).
- Non-code reading: a "task, world, verifier" test works for a report (task: summarise this ledger; verifier: figures match the ledger).
- DIAGNOSIS candidate: a test fails after a tool was renamed although the agent still works; the fault is in the test's coupling.
- Explanation prompt: why run the oracle before the agent?
