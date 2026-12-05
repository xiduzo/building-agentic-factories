# Memory Harnesses for Long-Running Research Agents
- id: R3-anFK1YM8 · url: https://www.youtube.com/watch?v=R3-anFK1YM8 · date: unknown · minutes: 13
- speaker / org: Stefania Druga, research scientist, Sakana AI
- substance: 4
- lessons: 16, 33
## Gist
Druga tests memory as a write, manage, read loop around a small local model. She changes only the recall policy and keeps the model fixed: no memory, similarity search, a ledger of decisions ranked for recall, and an oracle that hands over the right memory. Result: when the whole task fits in the window, memory adds only cost. When the answer lies hundreds of steps back, a ranked recall policy gets the right answer more often and spends fewer tokens. Bad memory is expensive; she asks that recall policy be a first-class metric.
## Ideas the course can use
- Memory is a loop (write, manage, read) around the model, not a store. (→ lesson 16)
- Test memory by a ladder: none, similarity search, a ranked ledger of decisions, an oracle. Change one thing, fix the model. Same structure as a clean experiment. (→ lesson 51, lesson 16)
- When everything fits in the window, memory brings no gain and adds cost. Memory pays when the needed fact is outside the window (asked at step 500, answer at step 124). (→ lesson 16, lesson 2)
- Even a perfect memory (oracle) does not reach full marks: the model can ignore the memory, misread it, or be confused. Having the right fact in context is not the same as using it. (→ lesson 16, lesson 51, lesson 2)
- A policy that ranks and keeps decisions beat a simple "do I need memory?" gate. (→ lesson 16)
- Bad memory costs tokens and sends the agent the wrong way; good recall saves tokens. Track the recall rule as a metric. (→ lesson 16, lesson 6)
- Core, recall and archival blocks: a small always-shown core, a recall block fetched when needed, an archive across sessions. (→ lesson 16, lesson 15)
## Evidence and numbers
- "When your task fits in context, the harness doesn't add much", same score with and without memory, "only added more cost" [00:06:30] (small experiment)
- 68 questions, several seeds, two local models; ranked recall best; also tested on a second benchmark [00:08:00] (fact candidate: one researcher's setup)
- Ran on one workstation with 96 GB memory, serial runs [00:02:35] (anecdote)
- Claims a company cut AI spend while raising use by moving to local models, better routing, caching, clean context (read from a tweet) [00:01:30] (second hand; do not use)
## Against the course
- Lesson 16 offers compaction, notes, resets, which assume memory always helps. This shows a case where it does not (task fits). Add the condition "only when the work will not fit".
## Usable material
- Prediction: add memory to a short task that fits in the window; what changes? (cost up, accuracy same).
- Lever: distance between the fact and the question (steps) against need for memory.
- Diagnosis: oracle gave the right memory, answer still wrong; first error is at the read, not the store.
