# Agents vs Workflows: Why Not Both? — Sam Bhagwat, Mastra.ai
- id: 8SUJEqQNClw · url: https://www.youtube.com/watch?v=8SUJEqQNClw · date: unknown (meta has no date; the talk refers to a blog post "in December" and a paper "in April") · minutes: 16
- speaker / org: Sam Bhagwat, co-founder of a TypeScript agent framework company (Mastra)
- substance: 2 (half opinion on discourse and APIs, half a short list of composition patterns)
- lessons: 8
## Gist
Opens with two "hot takes": model providers should not lecture developers on the one right way, and node-and-edge graph APIs are a bad default because teams should not need graph theory. Then a short catalogue of how agents and workflows compose. His frame: it is a trade-off between power and control, and you can use both.
## Ideas the course can use
- Plain-words models: an agent is "a turn-based game" (you take a turn, the agent takes a turn, the agent may take another with a tool call); a workflow is "a rules engine for your tech tree", where step B needs step A (he uses a strategy game as the picture). (→ lesson 8)
- "You can have power or you can have control": start with power and add control where something goes off the rails [00:10:08]. (→ lesson 8; fits the "lowest complexity" line)
- Add structure where reliability is poor: a giant medical document where 12 symptoms are not pulled out correctly; try "breaking that one LM call into 12 LM calls". Ask which part of your application performs worst. (→ lesson 8; → lesson 44)
- Composition: an agent can be a step, a workflow can be a tool, an agent can call other agents as tools (supervisor), workflows can hand off to agents, workflows nest. "The real alpha comes from using these patterns together." (→ lesson 8; → lesson 39)
- Dynamic tool injection: agents "can start failing if you give them double-digit numbers of tools", so choose which tools an agent holds for a task. (→ lesson 9; → lesson 15)
- Non-determinism makes tracing "10x as important" in AI work than in normal engineering [00:09:41]. (→ lesson 53)
- A shared vocabulary of agentic patterns is missing; he points to design patterns in architecture and software as a model. (→ course glossary)
## Evidence and numbers
- No data. The claims are opinion and experience from whiteboard sessions with users.
- "If it's not theoretically correct that probably means the theory is wrong, not the practice" (Q&A, [00:14:58]): the field is "a community of practice more than a community of theory".
## Against the course
- None found. Lesson 8 already says who owns control flow. His "power or control" framing is a handy one-line summary, but note he sells a workflow framework and argues against graph APIs, a commercial stake.
## Usable material
- Prediction: "A model call must pull 12 items from a long document and misses some. What first?" (split it into 12 focused calls, per the speaker)
- Explanation prompt: describe your own job's work as either a turn-based game or a dependency chain, and say why.
- Non-code example: none beyond the medical document extraction.
