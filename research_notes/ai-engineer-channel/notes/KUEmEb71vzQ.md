# Function Calling is All You Need — Full Workshop, with Ilan Bigio of OpenAI
- id: KUEmEb71vzQ · url: https://www.youtube.com/watch?v=KUEmEb71vzQ · date: unknown (meta.json has none) · minutes: 103
- speaker / org: Ilan Bigio / OpenAI (developer experience)
- substance: 3
- lessons: 5, 9
## Gist
A live-coding workshop that argues one idea: an agent is a loop around a model that asks for function calls, and memory, delegation, routing and background work are all just functions. He builds each from scratch in a few lines. It is code-heavy and has audio problems, but a few design rules are general.

## Ideas the course can use
- The model never runs a function. It states its intent; the application runs the code and returns the result. (→ lesson 5)
- An agent is a loop: call the model, run any requested calls, append results, stop when there are no more calls. One turn = let the model do everything. (→ lesson 5)
- Memory is two functions (add, read) over a store; the function description tells the model when to use it. When storing, search for similar memories and link new to old so a chain of updates survives. (→ lesson 9)
- Three delegation forms: handoff (swap the whole prompt and tools), nested call (a function that calls another model), manager with background tasks. (→ lesson 9)
- Background work: a function returns "delegated, pending" and a task id at once; the agent later calls a check-tasks function. The user can keep talking. Results must enter the conversation one at a time even when work runs in parallel (a queue). (→ lesson 9)
- Do not split into several agents until evals show you need to; if one agent with all tools works, keep it. Routing agents are mostly "glorified triage". (→ lesson 9)
- Many tools: split into clusters per agent, load tools on demand, or fine-tune. A function that loads more functions is a handoff. (→ lesson 6)
- Tool design: obvious to a human; enums so the model cannot make an invalid call. (→ lesson 6)
- A model can write its own tool at run time; he calls it very unsafe. (→ NEW: self-extending agents and their risk)

## Evidence and numbers
- "10 to 20" tools is a rule of thumb past which not to go [01:16:17] (fact candidate: tool count guidance; speaker calls it very general)
- He fine-tuned a small model on about 120 functions for a latency-sensitive case [~01:08] (anecdote)
- Realtime voice models were specially taught asynchronous function calls [01:39:48]

## Against the course
- None found. Nuance: he writes his own 70-line loop and avoids frameworks; the course is vendor-neutral and agrees.

## Usable material
- DIAGNOSIS: user waits while a hard task runs inside a blocking function call (the poem task) [00:37:03]. Fix: non-blocking task id.
- DIAGNOSIS: two contradicting memories ("project not ready", later "project done") both surfaced; fault at the memory store step [01:32:00].
- Prediction: five slow lookups in a row versus in parallel; how long?
- Explanation prompt: why must results from parallel tasks enter the chat one at a time?
