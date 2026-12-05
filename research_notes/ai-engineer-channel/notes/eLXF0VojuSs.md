# How to Construct Domain Specific LLM Evaluation Systems: Hamel Husain and Emil Sedgh
- id: eLXF0VojuSs · url: https://www.youtube.com/watch?v=eLXF0VojuSs · date: unknown (not in local data) · minutes: 19
- speaker / org: Hamel Husain (consultant) and Emil Sedgh (CTO, ReChat, real-estate software)
- substance: 4
- lessons: 51, 27, 31
## Gist
A real-estate assistant went from demo to production once the team stopped judging changes by feel and built a small evaluation system. The order matters: cheap assertions on failure modes first, then trace logging and human review, then synthetic inputs, and only later a judge model that is aligned to a human.
## Ideas the course can use
- Vibe checks get you to a demo, then stall: a change fixes one case and breaks another, and nobody knows the success rate (50% or 80%). (→ lesson 51)
- Start with plain assertions on failure modes seen in data (email not sent, invalid placeholder, repeated detail). They are almost free and give instant feedback. (→ lesson 26)
- "Looking at your data" is the key step; remove all friction, even by building your own small viewing and labeling page with domain filters. (→ lesson 31)
- Bootstrap test inputs with a model that role-plays the user (an agent for real-estate work), when you have no users yet. (→ lesson 51)
- Do not start with generic scores (conciseness, toxicity) or with tools; get the process right by hand first, use what you already have (CI, an existing dashboard). (→ lesson 51)
- A model judge comes late and must be aligned: a domain expert labels with critiques, iterate until judge and human agree. A spreadsheet is enough. (→ lesson 27)
- Side effect of the eval system: good cases feed fine-tuning data; human review cost falls as more checks are automated. (→ lesson 51)
## Evidence and numbers
- "we didn't really know what the success rate or failure rate was ... 50% of times or 80% of times" [00:01:30] (fact candidate: why measuring beats feeling)
- Complex request used "five or six different tools" in one command; the agent finished in about a minute what takes an agent-less user "a couple of hours" [00:18:08] (anecdote, one company)
- Speaker says few-shot prompting never replaced fine-tuning for them, for mixed structured/unstructured output [00:15:08] (one team's claim)
## Against the course
- None found. It supports lesson 27 (judge alignment) but says assertions come first; check that lesson 27 does not lead with a judge.
## Usable material
- Prediction: "Your team changes the instruction file and tries it three times; it worked. What do you know?" Options: success rate, nothing about other cases, etc.
- Explanation prompt: list three failure modes of a report-writing agent that you could check without a judge model.
- Diagnosis idea: a fix for one case breaks another because there is no regression set.
