# Evolving Claude APIs for Agents — Katelyn Lesse, Anthropic
- id: aqW68Is_Kj4 · url: https://www.youtube.com/watch?v=aqW68Is_Kj4 · date: unknown (not in meta) · minutes: 13
- speaker / org: Katelyn Lesse, head of the developer platform, Anthropic
- substance: 3 (a clear three-part frame for what a platform gives an agent; mostly product tour)
- lessons: 4, 5, 16
## Gist
She frames platform features around three jobs: use what the model is good at (thinking, tool calls), manage what is in the window (outside tools, memory, clearing old results), and give the model a computer so it can write and run code. Examples all come from a coding agent.
## Ideas the course can use
- Thinking amount as a setting: more time helps on hard debugging, a quick answer suits simple asks; a budget caps thinking tokens. (→ lesson 4)
- Tool use: a tool is a name, a description and an input schema. (→ lesson 4, 5)
- Three window moves: bring in from outside (MCP-style connections), keep outside and fetch when needed (memory), clear what no longer matters (editing out old tool results). (→ lesson 16)
- Old tool results are large and rarely help later responses, so clear them first. (→ lesson 16)
- Skills: folders of scripts, instructions and resources, loaded when the request and the skill description match; connections give tools and data, skills give expertise to use them. (→ lesson 5, 12)
- Letting the agent run code needs a safe place: secure sandbox, many containers, a session that survives the user walking away. (→ lesson 5)
- Model should know how much room is left in its window and act on it. (→ lesson 16)
## Evidence and numbers
- "we saw a 39% bump in performance" from combining memory with clearing old tool results, on internal evaluations [00:06:51] (fact candidate: context editing gain; internal and unpublished here)
- Million-token window offered on some models [00:07:11] (time-bound claim)
- Memory tool first version is a client-side file system, so the user controls the data [00:05:19]
## Against the course
- none found. The "give the model a computer" view is a position in the harness debate (light vs heavy scaffolding); a course lesson on harness should show it as one side.
## Usable material
- Diagnosis: a long session slows and gets worse; window holds hundreds of old file reads. First wrong: no clearing of old tool results.
- Prediction: "Which goes first when the window fills: the instructions, last turn's message or a file read twenty turns ago?"
- Non-code: a campaign agent storing brand rules in memory and loading them only for a landing page.
