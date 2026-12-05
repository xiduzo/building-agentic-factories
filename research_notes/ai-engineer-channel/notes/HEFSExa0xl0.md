# Teaching Coding Agents to do Spreadsheets - Nuno Campos, Witan Labs
- id: HEFSExa0xl0 · url: https://www.youtube.com/watch?v=HEFSExa0xl0 · date: unknown (not in meta) · minutes: 19
- speaker / org: Nuno Campos, Witan Labs
- substance: 5
- lessons: 5, 8, 9, 26, 27, 31, 51
## Gist
Four months of work to get coding agents good at spreadsheets, from about 50% to 92% on an internal financial-analysis benchmark. The biggest jump came from replacing about fifteen tools with one scripting console where the agent combines calls and keeps variables between calls. The durable part is the feedback loop: a formula engine and a render engine so the agent can check its own work. He also shares dead ends and what he learned about evaluation.
## Ideas the course can use
- Many sequential or parallel tool calls means you "invented a bad scripting language": give a real one, with state kept between calls. (→ lesson 9)
- A feedback loop only helps if the checking engine is faithful; a 50%-complete formula engine gives worse results because the agent trusts wrong errors. (→ lesson 26)
- Where no checker exists for your domain, build it (calculate, render). Work with no ready pass or fail. (→ lesson 27)
- Prefer deterministic evaluation (a golden sheet: same inputs, same outputs); a judge model makes it hard to tell whether the agent or the grader changed. (→ lesson 51, 26)
- Many "reasoning failures" are plumbing bugs: a wrong example in the skill, a failing tool the model keeps retrying. Read traces first. (→ lesson 31, 24)
- A rigid three-agent split with a five-step flow changed the kind of mistake (planning, easier to fix) but could not revisit discovery and context did not flow: a dead end. (→ lesson 8, 39)
- Domain notes in the prompt survived every redesign; they remind the model what to focus on rather than teach it. (→ lesson 12, 13)
- The interface will change with models; the verification loop will last. (→ lesson 24)
- Representations tried and dropped as the only view: SQL, XML, CSV, HTML; CSV views and rendering stayed as parts. (→ lesson 4)
## Evidence and numbers
- "around 50% accuracy ... got to 92%" on an internal benchmark [00:00:37]; 74% after the console [00:08:21] (fact candidate: effect of one design change, internal benchmark)
- "around 15 tools" replaced by one Node.js console [00:04:36]; "essentially zero timeouts" with a 5-minute limit [00:09:09] (vendor result)
- Console scripts were shorter than plain code mode (about 50 lines common) and gave more reasoning in between [00:07:00]
## Against the course
- Lesson 26 talks of pass or fail; this adds that the checker's fidelity decides. Lesson 8 favours fixed flows; here the fixed multi-agent flow failed and one agent with a console won.
## Usable material
- Diagnosis: the agent's formula "works" in the checker but breaks in the real file; find the part where the engine implemented only half the functions.
- Prediction: replace 15 tools with one scripting console: accuracy up, flat or down?
- Non-code (finance): revenue ambiguity (net, gross, which quarter, input or formula) as an ambiguity trap in a spec.
- Explanation prompt: why is a half-faithful checker worse than none?
