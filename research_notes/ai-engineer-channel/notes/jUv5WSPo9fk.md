# The Eyes Are The (Context) Window to The Soul: How Windsurf Gets to Know You — Sam Fertig, Windsurf
- id: jUv5WSPo9fk · url: https://www.youtube.com/watch?v=jUv5WSPo9fk · date: unknown (2025) · minutes: 14
- speaker / org: Sam Fertig, deployed engineer, Windsurf
- substance: 2
- lessons: 11, 16
## Gist
A light, partly comic talk. Generating code is easy; generating code that fits your codebase, rules and habits is hard, and context decides it. Windsurf splits context into "what" (user behaviour signals and hard evidence about the codebase) and "how much" (pick the right context, do not just widen the window).
## Ideas the course can use
- Two buckets of context: user state (code around the cursor, open files and order, clipboard, terminal) as heuristics; codebase state (code, docs, rules, saved memories) as hard evidence. Output depends on prompt plus both. (→ lesson 11)
- Same facts, different framing: a clue read as heuristic needs hard evidence to confirm. An intro joke shows that surface facts can be read as flattering or unflattering. (→ lesson 11, light)
- "More relevant, not more": a bigger window helped for a while, but choosing what goes in beats widening it, and also cuts latency. (→ lesson 11, 15)
- Finding relevant context gets harder as a codebase grows, and quickly. (→ lesson 15)
## Evidence and numbers
- "We have found much better results by optimizing for what context gets put into that window instead of just trying to make it bigger" [00:09:00] (vendor claim, no data)
- Privacy answer: servers "stateless... don't store... don't train" [00:12:57] (vendor claim)
## Against the course
- none found.
## Usable material
- Prediction: "Learner pastes a whole repo vs chooses 5 files. Which gives better answers and faster?" 
- Mostly pitch; little to add.
