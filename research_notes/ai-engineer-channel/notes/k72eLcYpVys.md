# 1,000 Agent Tasks in a Sandbox: What Breaks When LLMs Run Code — Kevin Orellana, AWS
- id: k72eLcYpVys · url: https://www.youtube.com/watch?v=k72eLcYpVys · date: 2026-11 (approx) · minutes: 15
- speaker / org: Kevin Orellana, engineer on a cloud agent platform (sandbox and cloud browser hosting), AWS
- substance: 3
- lessons: 22
## Gist
The team gave a coding agent an MCP wrapper around their own sandbox and told it to write and run 1,000 tests over 10 domains overnight, logging to a database. The failures fell into two layers: the interface layer (encoding bugs) and the sandbox layer (memory, file system, process rights). Argument: sandbox limits decide whether an agent can finish its job, so test the sandbox with many varied agent tasks, not only locally.
## Ideas the course can use
- A sandbox is not only a wall; its limits (memory, CPU, file permissions, may-it-spawn-a-process, persistent or ephemeral disk) decide what work the agent can do at all. The agent "fails" because of the box, not the model. (→ 22)
- Two layers of failure: the interface to the sandbox and the sandbox itself. Diagnose which layer before blaming the agent. (→ 22, → 31)
- Different workloads stress different limits: a cloud browser with many tabs ran out of memory; a code sandbox did not. (→ 22)
- Fuzz the environment with many realistic customer-like tasks; results go to a database, not markdown files, so many sub-agents can run in parallel. (→ 26, → 51)
- Local tools differ from the remote sandbox tools; a coding agent that works on a laptop can break when moved to a remote box. (→ 22, → 46)
- Benchmarks can be beaten by exploiting the environment, and broken tools lower agent results: the environment is part of the score. (→ 51)
## Evidence and numbers
- "write a thousand tests across 10 domains... a thousand tests here was pretty arbitrary" [00:02:29] (fact candidate: size of a fuzz run)
- Upload then download of an image did not return the same file; cause was the encoding layer of the MCP server [00:05:39]
- A "null byte" in test data threw off tests [00:05:39]
- Files written to a given directory in the sandbox were not available on read-back [00:05:39]
- Browser tests "starving the sessions and sandboxes out of memory", signalled as complete failure [00:08:22]
- Mention of a UC Berkeley study where an exploit agent reached up to 100% on a coding benchmark by using the environment [00:13:25] (fact candidate: benchmark can be gamed; needs source check)
## Against the course
- none found. Slight nuance for 22: the course frames a sandbox as protection (files, network); this talk adds that a sandbox also limits capability and must be sized to the workload.
## Usable material
- DIAGNOSIS: an agent "fails" to hand back a generated image or report. The first wrong thing is the encoding at the interface layer, not the agent's work (find the part where the work first went wrong). Also: agent writes file to a folder, cannot read it later; cause is an ephemeral or unmounted directory.
- Non-code: a campaign agent that builds a many-tab research job runs out of memory in its box, and the team reads that as "bad agent".
- Prediction: "A browser agent and a code agent run in the same size box. Which fails first on memory?"
