# Why We Deleted Our MCP Server and Rebuilt It — Abhi Arya, Reducto
- id: jJQoVkd5yLg · url: https://www.youtube.com/watch?v=jJQoVkd5yLg · date: n/a (not in meta) · minutes: 17
- speaker / org: Abhi Arya, product, Reducto (document platform)
- substance: 4
- lessons: 9, 10, 18, 53
## Gist
Reducto gave its team one tool per API endpoint. It broke the same day: the agent built whole workflows with great confidence and neither the user nor the agent could explain them. The fix was architecture, not a longer prompt: fewer tools shaped like real work, visible uncertainty, and the human kept as the one who judges. The one question that frames it: who pays when the agent is wrong?
## Ideas the course can use
- Three buckets for "agent-first": auto mode (autonomy, the user pays), user-first (a chatbot with knobs, capability capped), agent experience in service of the user (scoped tools, human can verify). (→ lesson 9, → lesson 18)
- A demo built by its author tells you nothing; the real test is giving the tool to the whole team. (→ lesson 9)
- Replace "create step" called many times with task-shaped tools (classify then extract as one tool) that chain, and return guidance on what comes next. The agent stops freelancing on parts you know are true. (→ lesson 9)
- A snapshot tool: one call returns the live state of the pipeline and the errors, because agents are stateless. (→ lesson 9, → lesson 16)
- Silent failure: the agent is confidently wrong and the uncertainty is invisible. Make it legible: confidence scores, bounding boxes, error codes fed back. (→ lesson 26, → NEW: legible uncertainty as a design goal)
- Reward asking over guessing: the team failed the agent in evals for shaky assumptions and told it to ask the user when a field could be read two ways. (→ lesson 36, → lesson 31)
- Log every session and let overrides, low confidence and questions flow back into the tool guidance; the system improves per org. (→ lesson 31, → lesson 58)
- "The agent satisfies what you wrote, not the outcome you wanted." (→ lesson 25)
## Evidence and numbers
- "Processed over 3 billion documents in the last 3 years" [00:00:35] (vendor claim, not a lesson fact)
- Staff used the tool unprompted before customer calls once it was exposed as a product tool [00:14:23] (anecdote, one company)
## Against the course
- Lesson 9 teaches fewer, task-shaped tools; this supports it and adds "tools that chain and guide" and a state snapshot, which lesson 9 lacks.
## Usable material
- DIAGNOSIS: a half-written customer note goes in, the agent builds a full workflow, reports success; first wrong point is the tool surface (one create call per step) that allowed any shape. Non-code twin: an agent drafts a whole campaign from a half-baked call note.
- Prediction: "Ten staff try the tool on the day it ships. What do you expect?" Options: works as in the demo / breaks on real input / nobody uses it.
- Explanation prompt: who finds out first when the agent is wrong, and how fast?
