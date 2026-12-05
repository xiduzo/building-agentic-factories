# Stop Using RAG as Memory — Daniel Chalef, Zep
- id: T5IMo5ntyhA · url: https://www.youtube.com/watch?v=T5IMo5ntyhA · date: 2025-12 (approx) · minutes: 7
- speaker / org: Daniel Chalef, Zep (memory framework vendor)
- substance: 3 (one sharp point, short, product demo)
- lessons: 16
## Gist
Storing loose facts in a vector index and calling it memory pulls back things that sound similar but do not matter. His case: define the kinds of thing your business cares about (goals, debts, income) and store memory as those typed objects with allowed fields, then retrieve by type.
## Ideas the course can use
- Similar is not relevant: asked for "favourite tunes", a memory store also returned the dog's name "Melody". (→ 16)
- Irrelevant facts pollute memory: a media assistant learned wake-up time and pet name, none of which the job needs. Decide what the agent is for before deciding what it keeps. (→ 16)
- Typed memory: the developer defines entity types with fields and rules (financial goal, debt, income source); retrieval filters by type, several searches at once. (→ 16)
- Memory is a design choice per business domain: "no one-size-fits-all memory". (→ 16)
- Vector similarity has no relations or time in it; the pitch is a graph that tracks when a fact held. (→ 16)
## Evidence and numbers
- None of note; one video demo of a finance coach. A paper is mentioned but not quoted.
## Against the course
- None found. If lesson 16 shows only summaries and notes, this adds typed records as a third shape of memory.
## Usable material
- Diagnosis: a music assistant recommends a song named after the user's dog; first wrong step: the dog fact was admitted to memory at write time.
- Non-code: a coaching or HR assistant remembering the user's mood remarks next to their salary, with no types.
- Prediction: given ten stray facts from a chat, which belong in memory for a finance coach?
