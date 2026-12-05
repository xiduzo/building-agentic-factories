# Your Agent Hates Your CLI - Ayush Bhardwaj, Allos AI
- id: rS36lYuvXQ8 · url: https://www.youtube.com/watch?v=rS36lYuvXQ8 · date: unknown (2026, mentions June and October audits) · minutes: 12
- speaker / org: Ayush Bhardwaj, Allos AI (built a CLI that searches past agent sessions)
- substance: 5
- lessons: 9
## Gist
Agents write small programs around your tool (pipes into head, tail, grep, Python) and never file a bug. Read your own agent transcripts as product analytics: the workaround is the bug report. Pipes also hide failures. Fix the tool with selection flags, teach the flag in the skill file, and replay real commands as tests.
## Ideas the course can use
- The workaround is the bug report: look at what the agent does right after a call. (→ lesson 9)
- Silent failure through a pipe: without "pipefail" a pipeline returns the exit code of its last command, so a failed test piped into head looks like success; or the tail shows three harmless lines and the error never reaches the model. Advice: fail loudly, last lines hold a short summary and a path to the full log. (→ lesson 9) [00:02:12-00:02:43]
- "Pipe tax": the agent hand-writes the same cut-down command every time; each is another guess about where the answer is. 83% of pipes were a pattern seen at least 10 times. (→ lesson 9) [00:03:39-00:04:15]
- Selection flags (range, fewer fields, several at once) beat size caps: a cap does not tell which part matters. (→ lesson 9)
- Agent mode: tool detects an agent (an environment variable) and prints plain tables, says how many rows were cut and how to get more, errors as JSON. (→ lesson 9)
- Teach the flag in the skill file or help text; agents "take their teaching literally": after a flag became a no-op but the skill still named it, 95 of 95 searches still used it. Stale docs are bugs. (→ lesson 9) [00:06:53]
- Transcripts as tests: commands the agent ran are test cases, the next action is a rough answer key; a retry with other arguments marks a failing case. Hold some cases back. (→ lesson 9)
- Agents are poor at designing tools for agents: most official tool servers wrap an existing API; context files written by agents did not help. Humans decide the design, agent checks it against real use. (→ lesson 9)
## Evidence and numbers
- "More than 20,000 agents, about 3 million tool calls ... not a single bug report" (one content platform's tool server) [00:01:19] (fact candidate)
- "about 20,000 agent calls ... 14 CLIs ... a quarter fed output into filters" [00:01:50] (fact candidate: speaker's own sample)
- Plain agent "zero of six hard questions" versus "six of six" with the CLI changes; cost fell 41% [00:06:13] (fact candidate: another team's result)
- Output the model read fell 59% but was about 0.5% of all tokens; cost and time did not improve [00:09:47] (fact candidate: measure turns and right answers, not tokens)
- "flagged issues in 97% of [tool descriptions]" [00:10:40] (fact candidate; source study not named in talk)
## Against the course
- Contradicts "give the agent a rich tool and trust it" and "let the agent choose how much output to read": a tool that leaves cutting to the agent costs reliability. Check lesson 9 for any size-cap advice.
## Usable material
- Failure stories (first hand, strong): (1) test suite piped into head reports success though tests failed; (2) error trimmed by tail, model reports success; (3) skill still tells the agent to use a dead flag, 95 of 95 calls obey. Each fits a diagnosis step with the fault at the tool output, not at the model.
- Prediction: a flag exists, help text does not mention it; does the agent use it? (talk: one in 10 for a quiet test mode, 81% for a limit flag it knew).
