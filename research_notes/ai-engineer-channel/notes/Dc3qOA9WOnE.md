# Vibes won't cut it — Chris Kelly, Augment Code
- id: Dc3qOA9WOnE · url: https://www.youtube.com/watch?v=Dc3qOA9WOnE · date: unknown (not in meta) · minutes: 16
- speaker / org: Chris Kelly, Augment Code
- substance: 2
- lessons: 25, 28
## Gist
Opinion talk: production software needs engineers, because the job is changing software safely, not producing code. Give agents what a good engineer needs (documented standards, reproducible environments, fast tests, clear tasks), treat code review as the key skill, and use a create-refine loop on a plan file.
## Ideas the course can use
- "Code is not the job, as blueprints are not the job of an architect": the job is thousands of decisions. (→ lesson 25)
- The job is "changing software safely": knowledge, version control, tests, types, deploy strategy. Context may help on the knowledge part. (→ lesson 25)
- Make the codebase easy for agents: documented standards, reproducible environments, easy tests, clear boundaries, defined tasks. A vague task is wrong for a junior too. (→ lesson 25, 28)
- Code review is the most important skill; review tools list files in alphabetical order, not in the order a change makes sense. (→ NEW: review order of a change)
- Distrust what the agent says it did: "I just skimmed the file" is a human phrase from training data, not a record of an action. (→ lesson 26, NEW: agent self-report is text)
- Accept "different, not worse" code; use rules and linters to stop style arguments. (→ lesson 25)
- Create, refine loop: ask for a plan file, edit it, have the agent execute against it, then tweak. (→ lesson 25)
## Evidence and numbers
- "four nines" used as the definition of production [about 00:03:00] (no claim beyond that)
- "tractors didn't get rid of farming" analogy, no data [about 00:03:30]
## Against the course
- none found. He claims pattern matching fails at some scale; this is opinion with no evidence.
## Usable material
- Prediction: agent says it "scanned" a file; did it read it? Options: yes, no, unknown.
- Non-code: a vague brief ("make this button do something different") versus a defined task.
- Pitch-heavy and anecdotal; keep the self-report point only.
