# Don't Build Agents, Build Skills Instead – Barry Zhang & Mahesh Murag, Anthropic
- id: CEvIs9y1uog · url: https://www.youtube.com/watch?v=CEvIs9y1uog · date: unknown (about five weeks after the skills launch, so late 2025) · minutes: 16
- speaker / org: Barry Zhang and Mahesh Murag, Anthropic (creators of the skills format)
- substance: 4
- lessons: 13, 14, 10, 16, 58
## Gist
The agent underneath can be general: a model with a runtime that gives it files and code. What differs between domains is expertise, and expertise should be packaged as skills: plain folders of instructions and scripts that load only when needed. The talk gives the vision (an agent, connectors, and a library of skills), the three kinds of skills, and the open problems: testing, versioning, dependencies, sharing.
## Ideas the course can use
- Brilliant but without expertise: you want the experienced tax professional, not the genius who rederives the tax code from first principles. A skill is a way to give consistent procedure to a capable generalist. (→ lesson 13, lesson 14)
- One general agent plus connectors plus a library of skills replaces "one agent per domain". Connectors give the link to the outside world; skills give the know-how. (→ lesson 10, lesson 13)
- Progressive disclosure so that hundreds of skills can exist: only a name and description are visible at the start; the main file loads when needed; the rest of the folder is read on demand. (→ lesson 13)
- Scripts inside skills: when the agent writes the same helper again and again, save it into the skill so the next run is consistent and cheaper. A script is self-documenting, can be changed, and stays out of the window until used. (→ lesson 14, lesson 44)
- Three kinds of skills: foundational (new general abilities, like making office documents), partner (how to use a company's product), and organisation or team skills (internal best practices and odd internal software). Enterprises showed the most traction. (→ lesson 13, lesson 53)
- Non-technical authors: finance, recruiting, accounting and legal people write skills. (→ lesson 13)
- Skills as the tangible kind of memory: only procedural knowledge, not everything; whatever the agent writes down can be used by a later version of itself. Goal: "day 30 is better than day one". (→ lesson 16, lesson 58)
- Treat skills as software: tests, versioning, dependencies, measuring output quality, checking that the skill triggers at the right time. Listed as open work, not as done. (→ lesson 51, lesson 53)
- Analogy: model is the processor, runtime is the operating system, skills are the applications. (→ lesson 13)
## Evidence and numbers
- "Since our launch five weeks ago... a very quickly growing ecosystem of thousands of skills" [00:04:48] (fact candidate: skills ecosystem size at that time; ages fast)
- "Fortune 100s" and developer-productivity teams "serving thousands or even tens of thousands of developers" use skills for style and internal software [00:06:19] (claim, no figures)
- Financial services and life sciences offerings launched with a set of connectors and a set of skills [00:09:24]
- Skills "might take weeks or months to build and be maintained" [00:07:52] (opinion)
## Against the course
- Lesson 8 asks who owns control flow (workflow or agent). This talk says the specialised-agent-per-domain idea is giving way to one general agent plus skills; lesson 8 or 13 might note that skills move some "workflow" logic into know-how the agent chooses to load.
- No data supports the claim; it is a vendor view, so keep it as a view.
## Usable material
- Explanation prompt: "Why would you hire the tax professional and not the genius? What is the skill in this picture?"
- Prediction: "The agent writes the same slide-styling script every day. What do you change?" (save it as a script in the skill).
- Non-code example: a finance team writes the month-end closing procedure as a skill, with a script that builds the standard table.
