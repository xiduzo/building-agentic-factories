# Why Bigger Context Windows Won't Save Your Agent — Elizabeth Fuentes Leone, AWS
- id: DrfyORO8RqA · url: https://www.youtube.com/watch?v=DrfyORO8RqA · date: unknown (meta has none) · minutes: 16
- speaker / org: Elizabeth Fuentes Leone, AWS (open-source agent framework Strands)
- substance: 3
- lessons: 2, 16
## Gist
When a tool returns a lot of data (for example logs), the window fills, the model forgets the middle and starts to hallucinate. More window is not the fix. She groups the fixes as externalize, select, compress and isolate, and shows each with a small agent-framework setting. The transcript is auto-generated and rough in places.
## Ideas the course can use
- Four moves for window pressure: externalize (move big data to storage), select (fetch only what is relevant), compress (summarize or compact), isolate (separate context across agents). (→ lesson 16, lesson 15)
- Memory pointer: a tool saves large output to storage and returns only an ID; the agent keeps the ID in its window and fetches the data when it needs it. (→ lesson 16, lesson 15)
- Three conversation managers: sliding window (keep the recent messages), summarization (summarize old ones), and a mix (summary of old plus recent ones verbatim; example 50% summarized, last four kept). (→ lesson 16)
- Short-term memory is the recent conversation; long-term memory is a vector store that a new session can read; relation memory is a graph of entities. (→ lesson 16)
- Sharing one window between agents "is like adding garbage to the other agents"; pass pointers instead. (→ lesson 2, lesson 33)
- Failure: an agent loops, calling the same tool again and again. Fix with a clear tool answer and a cap on calls per tool (her example: three). (→ NEW: loop caps as a guardrail)
- Slow tools: use asynchronous start-job and check-status tools so the agent is not blocked. (→ NEW: slow external calls)
- Anti-patterns: stuffing everything in; naive summarization that drops what the agent needs; context poisoning (a bad or injected item sits in the window). (→ lesson 2, lesson 16)
## Evidence and numbers
- "the engine is going to forget the middle in the curve. It's only going to remember the first part and the last part" [00:01:54] (fact candidate: lost-in-the-middle; speaker's claim, no source given)
- "every time this content window is going to grow" with each log fetch [00:01:05]
- Cap example: each search tool allowed three invocations [00:11:26]
## Against the course
- Lesson 16 (compaction): she warns that summarization can lose what the agent will need, so compaction should keep a pointer back to the full data. Check that the lesson says this.
## Usable material
- Diagnosis: an agent that watches an application fetches logs on every turn; the window fills with raw logs and answers get worse. First wrong place is the tool result being placed in the window instead of stored.
- Diagnosis: an agent calls the same search tool forever; first fault is a vague tool answer with no call cap.
- Non-code: any report agent that pulls large tables can store them and keep only a reference.
