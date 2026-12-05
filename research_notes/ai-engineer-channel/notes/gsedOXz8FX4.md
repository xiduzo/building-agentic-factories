# Memory Masterclass: Make Your AI Agents Remember What They Do! — Mark Bain, AIUS
- id: gsedOXz8FX4 · url: https://www.youtube.com/watch?v=gsedOXz8FX4 · date: unknown (not in meta.json) · minutes: 51
- speaker / org: Mark Bain (AIUS), with guest demos from Cognee, Neo4j and Zep (Graphiti) speakers
- substance: 2 (one useful 5-minute segment on memory that fits the business domain; the rest is physics speculation and vendor demos)
- lessons: 16
## Gist
The workshop is about graph memory. The long opening claims memory and compute are linked by physics; that part is speculation and not usable. The useful part is the Zep segment: dumping arbitrary facts into a vector store pollutes memory, so memory should have a shape that matches the business (entities such as goals, debts, income).

## Ideas the course can use
- "Semantic similarity is not business relevance." A memory that stores every fact the model hears returns the dog's name when asked for favourite tunes. A note must be chosen, not logged. (→ lesson 16)
- Memory with a declared shape: the developer defines what kinds of thing the memory holds (financial goal, debt, income source) and what fields they have, so retrieval can filter by kind. Same idea as a template for a handoff note. (→ lesson 16, → NEW: what goes in a note)
- Relationships kept with facts preserve cause, so a retrieval can explain why; a lone fact cannot. (→ lesson 16)
- Memory per user kept physically separate "works really well" (a panel remark); links to blast radius. (→ lesson 52)
- No benchmark for memory exists yet, so one speaker proposes a simulation arena that compares memory tools on the same task. (→ NEW: testing a memory)
- Noisy memory is weakly connected memory; a fact with no links is more likely to be wrong (a panel answer, offered as opinion). (→ lesson 16)

## Evidence and numbers
- "semantic similarity is not business relevance" [00:31:32] (supports the claim that stored facts need selection).
- "irrelevant facts pollute memory" [00:29:54] (media-assistant example: wakes at 7, dog named Melody).
- Spoken as belief, not data: "all of our agents that will be executing code in terminals will be going through agentic firewalls" [00:40:04].

## Against the course
- none found. Lesson 16 shows three ways to free room; this talk adds a fourth question, "what is worth keeping", which the lesson does not ask.

## Usable material
- Diagnosis idea: a finance coach agent keeps "pays $5,000 rent" and "dog is Melody". Later advice mentions the dog. Find the part where the work first went wrong (the write step that stored everything).
- Explanation prompt: why does a note that says "everything we discussed" help less than one that lists three decisions?
- Skip the physics claims; they are not supported and not relevant.
