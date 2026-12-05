# Break It 'Til You Make It: Building the Self-Improving Stack for AI Agents - Aparna Dhinakaran
- id: Qvp9vw4jJQ8 · url: https://www.youtube.com/watch?v=Qvp9vw4jJQ8 · date: unknown · minutes: 14
- speaker / org: Aparna Dhinakaran, Arize AI
- substance: 3 (a clear ladder of eval levels, with a demo on a real agent)
- lessons: 31, 58
## Gist
Many teams judge a new prompt by how it felt on a few examples in a spreadsheet. She proposes eval at four levels: tool call (right tool, right arguments), trajectory (right order, converges in few steps), session (multi-turn, keeps context) and then eval of the evals. Two loops run together: one improves the agent, one improves the judge prompts, with a golden data set.
## Ideas the course can use
- Prompt changes judged "by feel" on a few cases, in a spreadsheet, without a way to include product people. (→ 31)
- Four levels: tool call (right tool and right arguments), trajectory (order of calls, steps to finish, does it veer off and burn tokens), session (consistent tone, does not ask the same question again, keeps context of earlier turns), and the judge. (→ 31)
- Look across all paths first: a map of the agent's routes with a score per route shows where the weak branch is (in the demo, "search" questions were right only about half the time). Then drill into traces. (→ 31, → 58)
- A tool can be the right tool with wrong arguments; a score on "right tool" alone hides it. (→ 31)
- The judge can be wrong: check its labels, keep a golden set, and revise the judge prompt like any prompt. Two loops: agent and judge. (→ 31, → 58)
- Self-improving stack: evals, tracing, observability, experiments and optimisation joined in a cycle. (→ 58)
## Evidence and numbers
- "about half and half of times we're getting it correct" on search questions in the speaker's own copilot [00:06:15] (one case)
## Against the course
- none found.
## Usable material
- DIAGNOSIS idea: a search route is right half the time. Clues: tool-call score says "right function"; argument score says "arguments do not match the required parameters". First wrong step: the plan step passed the wrong arguments, taken from the chat history.
- Prediction: a score says "the function call is correct". Does that mean the call worked? (no, arguments may be wrong)
- Explanation prompt: why must the judge have its own test data?
