# Skills are new features: Building Skill-Centric Harness — Yogendra Miraje, FactSet
- id: 7jjudsEhBtM · url: https://www.youtube.com/watch?v=7jjudsEhBtM · date: unknown (2026) · minutes: 17
- speaker / org: Yogendra Miraje, principal AI engineer, FactSet (financial data and research)
- substance: 5
- lessons: 13 (also 14, 31, 46)
## Gist
When an agent is the product's front door, features become skills: prompts say who the agent is, tools say what it can reach, skills say how a task gets done. A minimal harness needs a registry of skill name, description and path in the system prompt, plus a file-read tool. Descriptions are routing signals. Skills drift when the model changes, so they need evals; past ten skills you need shortlisting; past a hundred you need governance.
## Ideas the course can use
- Who / what / how: prompt, tools, skills. (→ lesson 13)
- Progressive disclosure in practice: only name, description and path sit in the prompt; the body loads when the agent picks the skill. (→ lesson 13)
- "Descriptions are routing signals": write them about the user's request, with trigger words, and keep them distinct. Two near skills (HTML report, PDF report) are separated by one word: "only when the user asks for a PDF". (→ lesson 13)
- Cut skills by user intent, not by data model: "earnings preparation" instead of "estimate analysis"; "pre-market briefing" instead of "news" plus "analyst ratings". Expect to refactor several times. (→ lesson 14)
- Skills are contracts versioned to a model, not documentation. "Skills without evals are wishful thinking." Rerun evals on every model change. (→ lesson 13, 31)
- Past ten skills, shortlist with embeddings or a small model; past hundreds, hierarchy plus metadata filters. (→ lesson 15, 13)
- Governance in five parts: admission (should it exist or merge into one), ownership (named maintainers like code owners), boundaries (allow-listed tools as access control), life cycle (versions, deprecation, change log), coherence (periodic audit). (→ lesson 13, 46, 52)
- For non-technical users skills are model-chosen only; no slash commands to remember. Anyone who knows the product can ship a skill; engineers ship the harness. (→ lesson 13, 46)
## Evidence and numbers
- "More than 10 skills... time to think about shortlisting" [00:12:40]; "hundreds" need hierarchy [00:13:30] (practitioner rule of thumb, not data)
- Skills open-sourced and shipped by a model vendor "last year October" [00:01:00] (fact candidate, date to verify)
## Against the course
- Lesson 13 may present skills as how-to documents. This says treat them as versioned contracts that can break on a model swap. Add.
## Usable material
- DIAGNOSIS (first-hand): after a model upgrade the agent stopped obeying a skill, though not one line of the skill changed. Fault: the new model weighted the start of the skill; the critical instruction sat at the end. Clues: change only in model; instruction at the bottom. Fits a figure with parts: skill file, model, output.
- Prediction: "You swap in a newer model and change nothing else. What do you do first?" (rerun the skill evals)
- Non-code: research report skills for a company (research, report as HTML, report as PDF).
