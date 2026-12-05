# How to Build Planning Agents without losing control - Yogendra Miraje, Factset
- id: sl3icG-IjHo · url: https://www.youtube.com/watch?v=sl3icG-IjHo · date: not in metadata · minutes: 16
- speaker / org: Yogendra Miraje, FactSet (financial data company)
- substance: 3
- lessons: 35, 36 (also 6, 8, 25, 31, 46)
## Gist
For enterprise work, the speaker argues for an "agentic workflow": the agent plans the workflow and runs it, but under limits. A short, plain-language "blueprint" goes first (steps in natural words, with the tools each step may use), then a planner turns it into exact calls, an executor runs them, and a joiner decides to re-plan or finish. The blueprint keeps the planner from being overloaded and gives people a place to take control. Evals are named as the thing without which none of it works.
## Ideas the course can use
- Vocabulary split: a "workflow agent" is a fixed workflow run by an agent (the workflow is in control); an "agentic workflow" is a workflow planned and run by an agent (the agent is in control). The speaker admits the names confuse. (→ lesson 6, 8)
- Two plan layers: a high-level natural-language blueprint, then a low-level plan with exact tool calls. The blueprint gives control over planning, limits which tools the planner sees, makes behaviour easier to read, and lets non-technical people join in because words are less scary than a graph. (→ lesson 35, 36)
- Plan, execute, join: after the join step either re-plan or end; set a recursion limit so the agent does not loop forever. (→ lesson 34, 35)
- A planner given too much gets "cognitively loaded"; fewer tools in view helps. (→ lesson 14, 16, 35)
- Design tools from the agent's side: purpose (when to choose it), detailed description (when to call it), input and output contract (how to use it); add validation checks as brakes. Tools relate many to many to the company's services, not one to one. (→ lesson 9, 13)
- Evals per component and end to end, by aspect: tool choice by code, "plan matches blueprint" by model judge, report format by a person. (→ lesson 27, 31, 51)
- When not to use it: fixed repeated tasks (use an ordinary pipeline), work that cannot be written as a workflow, strict compliance or safety work needing the same result each time, tight cost or delay limits. (→ lesson 6, 47)
## Evidence and numbers
- None measured. Example only: preparing for a company's earnings call (summarise last call, fetch financial data, suggest questions, write report) [00:09:21]. Response "pretty much vanilla" before, structured after: anecdote.
## Against the course
- none found. It supports the course line that more autonomy costs control; it adds the blueprint as a middle layer lesson 35 may not name.
## Usable material
- Non-code: a research team's earnings-call brief as a four-step blueprint; a person edits the blueprint before any tool runs.
- Prediction: where is the cheapest place to correct a wrong approach: blueprint, plan, or finished report?
- Diagnosis: planner given 60 tool descriptions picks the wrong data source; the first wrong place is the tool list, not the model.
- Recall: what does the joiner decide?
