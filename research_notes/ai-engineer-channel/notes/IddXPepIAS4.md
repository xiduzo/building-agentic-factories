# Using Spec-Driven Development for Production Workflows - Erik Hanchett, AWS
- id: IddXPepIAS4 · url: https://www.youtube.com/watch?v=IddXPepIAS4 · date: unknown (not in meta) · minutes: about 17
- speaker / org: Erik Hanchett, senior developer advocate, AWS (Kiro)
- substance: 2
- lessons: 25
## Gist
Write requirements, then a design, then a task list as files before any code, and review each with the agent in the middle. Partly a product demo of an AI IDE. The general part: agents are like eager interns, and written, reviewed documents steer them better than a prompt.
## Ideas the course can use
- Agent as an eager intern: it drops everything for the first idea it hears. Write it down, check it, then act. (→ lesson 25)
- Three artifacts in order: requirements, design, task list; the human edits each before the next starts, "it is only as good as what you put in". (→ lesson 25)
- Clarifying questions before the requirements phase reduce guessing. (→ lesson 25)
- Ask for a small first slice (an MVP of the first tasks) so something works early. (→ lesson 25)
- Property-style tests derived from requirement and design: check a rule against many generated inputs, not one example. (→ lesson 26 link, NEW: tests derived from the spec)
- Context has a "Goldilocks" size: a steering file with too much or too little information both hurt. (→ lesson 25)
- Pull requirements from the ticket system so the spec starts from what the product owner wrote. (→ lesson 25)
## Evidence and numbers
- "tens of thousands of downloads" at launch [about 00:06:00] (marketing, not a fact worth keeping)
- Requirements written in a structured "when X, the system shall Y" form (EARS) [00:10:52] (fact candidate: a common requirement format)
## Against the course
- none found. He says the human reviews all generated code and is the one blamed, which matches a human-gate view.
## Usable material
- Non-code: a campaign brief written as audience, message, tasks; the reviewer edits it before production starts.
- Prompt: "what is the cost of letting the agent go from idea to code with no written spec?" Compare with the intern story.
- Note: mostly a pitch; low substance.
