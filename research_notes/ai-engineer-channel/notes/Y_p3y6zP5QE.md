# Build Your Own Team of Managed Agents - Jack Wotherspoon, Google DeepMind
- id: Y_p3y6zP5QE · url: https://www.youtube.com/watch?v=Y_p3y6zP5QE · date: unknown · minutes: 20
- speaker / org: Jack Wotherspoon, developer experience engineer, Google DeepMind
- substance: 2
- lessons: 39, 36, 22, 52
## Gist
A vendor demo of cloud-hosted ("managed") agents that run in a sandbox behind a single API call. The useful general ideas are that conversation state and the file environment are separate things, so a fresh agent can pick up the files of an earlier one, and that secrets can be kept out of the sandbox by a proxy.
## Ideas the course can use
- Split the conversation (turns) from the environment (files). A second agent gets a fresh context window but the same environment, so work passes through files: researcher writes metrics file, analyst reads it, a third writes the report. (→ lesson 39, 33)
- Secret never enters the sandbox: a placeholder token sits inside; a proxy swaps in the real token when the call goes to the matching service, so the agent cannot find and misuse it. (→ lesson 52, 22)
- Triggers: a schedule (a briefing before the market opens) wakes an agent, it runs and sends a result by webhook. (→ lesson 43, 45)
- Narrow agents with one purpose, rather than one broad task with no way to measure it. (→ lesson 39, 51)
- Why not run on your laptop: it does not scale, you cannot share your set-up with a colleague, verification steals your browser. (→ lesson 22, 46)
- Each step the agent takes is saved as a trace to look at and tune. (→ lesson 31)
## Evidence and numbers
- Model output limit "around 64K tokens" versus a new model where a 1 million token window is shared between input, thinking and output [00:07:49] (vendor claim, about a product; skip).
## Against the course
- none found. Product names (and the pitch) must stay out of lesson text.
## Usable material
- Non-code: financial research relay (filings researcher, quant analyst, report writer) passing files.
- Prediction: "the second agent starts with an empty window but the same folder; what does it know?"
- Mostly a product tour: short note.
