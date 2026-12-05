# What the Best Agents Share - Mardu Swanepoel, Flinn AI
- id: 7CrPrHgoEYk · url: https://www.youtube.com/watch?v=7CrPrHgoEYk · date: unknown · minutes: 10
- speaker / org: Mardu Swanepoel, Flinn AI
- substance: 3
- lessons: 6, 24
## Gist
Four patterns seen in well-regarded agents (a legal tool, a coding editor, a general task agent, an assistant): focus modes, transparent execution, personalization, reversibility. Each one is justified by what it gives the user, not only the builder.
## Ideas the course can use
- Focus modes: constrain the action and input space (plan mode, research mode, debug mode). Builders can drop tools and tune evals for a smaller space; users learn what to ask. Plan mode writes no code and asks questions; debug mode works from hypotheses. (→ lesson 6)
- Transparent execution: show the plan list, the context, the tool calls with inputs and outputs. It moves the user from delegation to collaboration, builds trust, and lets the user stop a wrong step early. (→ lesson 24)
- Personalization: optimise for "speed to understanding", not speed to outcome; a fast output that misses how the user works is useless. Playbooks (a firm's method for reviewing a contract), memory, skills. (→ lesson 6)
- Reversibility bounds the cost of a mistake, so users dare to give higher-value tasks. Undo at line, file, and conversation level; run several models on one input and keep one. (→ lesson 24)
- Legal work in a word processor: changes shown as tracked changes the way a human reviewer would. (→ non-code example for lesson 24)
## Evidence and numbers
- none (no measurements; claims are observations of products).
## Against the course
- none found. "Transparent execution" may conflict with a lesson that hides trace detail from the reader; check lesson 24.
## Usable material
- No failure story. Prediction: a user cannot undo an agent action; what happens to the size of task they hand over? (Talk says: they hand over smaller, lower-value tasks.)
- Explanation prompt: why optimise speed to understanding over speed to outcome?
