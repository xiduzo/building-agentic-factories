# Code Mode: Let the Code do the Talking - Sunil Pai, Cloudflare
- id: 8txf05vVVl4 · url: https://www.youtube.com/watch?v=8txf05vVVl4 · date: n/a (not in meta) · minutes: 20
- speaker / org: Sunil Pai, agents SDK, Cloudflare
- substance: 4
- lessons: 9, 10, 15, 22
## Gist
With hundreds of tools, tool calling breaks: the context fills and every call is a slow round trip. Instead let the model write code that runs in a sandbox next to the API. Two tools (search, execute) replaced a huge tool list. The deeper claim: when people can generate code to talk to systems, the safe part is a sandbox that starts with no capabilities and receives each one explicitly.
## Ideas the course can use
- Code mode: the model writes a short program (loops, state, parallel calls) and runs it once, instead of many JSON round trips. (→ lesson 9, → lesson 15)
- Search and execute: search takes the whole API spec as input and the model filters it with code; execute calls functions. A wide surface becomes two tools. (→ lesson 15, → lesson 10)
- Capability-based sandbox: start with nothing (no fetch, no APIs), grant capabilities explicitly, control outgoing network, and keep full observability so you can answer "why did it make that trade last Tuesday". (→ lesson 22, → lesson 53)
- "The model stopped generating a program and started inhabiting the state machine": given a canvas of strokes, the model read the state and played the game with no game code. (→ NEW: agents operate on state instead of building an app)
- Agents are a user class that lives in registries and dreams in types: markdown docs, errors that say what to do next, searchable discovery. (→ lesson 9)
- Generated UI per user from the context the system already holds. (→ NEW: generated interfaces, low priority)
## Evidence and numbers
- "About 2,600 API endpoints... about 1.2 million tokens in your first call" if each were a tool [00:03:15] (fact candidate: cost of one tool per endpoint, vendor figure)
- Reduced to "1,000 tokens... 99.9% reduction" with two tools [00:03:15 to 00:04:00] (fact candidate, vendor claim)
- "About eight round trips" for the DDoS example with plain tool calls [00:04:48] (illustration)
- Live demo struggled on stage; the speaker says it worked in tests [00:06:27] (caution: demo, not evidence)
## Against the course
- Lesson 9 teaches "fewer, task-shaped tools". Code mode is a third answer (give the model a language), with a cost: the sandbox becomes the safety boundary, which lessons 18 and 22 must carry.
## Usable material
- Prediction: "A page is under attack at 3 a.m. Which design blocks the attackers faster: 8 round trips or one script?" Then ask what the script must not be able to do.
- Lever: tools exposed vs tokens in the first call.
- Non-code: a person with no coding skill asks "rename these photos by date and place"; the same pattern serves non-engineers.
- Explanation prompt: why start a sandbox with no capabilities and add, instead of start open and remove?
