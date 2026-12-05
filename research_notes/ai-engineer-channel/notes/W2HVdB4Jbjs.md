# Architecting Agent Memory: Principles, Patterns, and Best Practices — Richmond Alake, MongoDB
- id: W2HVdB4Jbjs · url: https://www.youtube.com/watch?v=W2HVdB4Jbjs · date: unknown (not in meta.json) · minutes: 18
- speaker / org: Richmond Alake, MongoDB
- substance: 2 (a short taxonomy of memory types, wrapped in a vendor pitch)
- lessons: 16
## Gist
Agents are stateless unless you give them memory. Alake names a set of memory types (persona, toolbox, conversation, workflow, episodic, entity, agent registry) and says memory management is organising what goes into the context window, not stuffing it. The rest is a pitch for one database as "memory provider".

## Ideas the course can use
- Memory management as a loop: generation, storage, retrieval, integration, updating, deletion; he says retrieval matters most and a forgetting mechanism is better than hard deletion. (→ lesson 16)
- A big window is not a place to put all your data; it is for pulling in the relevant memory and structuring it. (→ lesson 16)
- Workflow memory: a failed run is stored as experience, then pulled into the next run so the model avoids that step. Fits "a note the next session reads". (→ lesson 16, → NEW: failure notes as memory)
- Toolbox memory: keep tool descriptions in a store and fetch only the relevant ones before the model call, because a prompt can hold only a limited number of tools. (→ NEW: tool selection as retrieval)
- Memory kinds borrowed from people (short-term, long-term, working, semantic, episodic, procedural) as vocabulary for what a harness can keep. (→ lesson 16)

## Evidence and numbers
- "the guidance from OpenAI is you should only put the schema of maybe 10 to 21 tools in the context window" [00:11:00 approx, section on toolbox] (fact candidate: tool-count limit; weak, spoken from memory, vendor guidance).
- No measurements are given.

## Against the course
- none found. He says "you don't delete memories ... implement forgetting"; lesson 16 treats resets as loss, which agrees.

## Usable material
- Recall prompt: name three things a harness can store between sessions that are not the chat itself.
- Non-code: a campaign agent that stores "this subject line failed last quarter" as workflow memory.
