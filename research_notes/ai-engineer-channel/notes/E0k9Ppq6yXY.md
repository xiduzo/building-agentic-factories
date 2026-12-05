# Stateful Agents — Full Workshop with Charles Packer of Letta and MemGPT
- id: E0k9Ppq6yXY · url: https://www.youtube.com/watch?v=E0k9Ppq6yXY · date: unknown (not in meta.json) · minutes: 80
- speaker / org: Charles Packer, Letta (author of MemGPT)
- substance: 4 (clear mental model of memory as managed context; the hands-on parts are tool-specific)
- lessons: 16, 33
## Gist
A model has no state of its own; only the weights and the context window. So an agent that learns must have a mechanism that updates state between calls. Packer's design: treat the harness as a memory manager. A small "core" memory sits in the window, bigger stores sit outside, and the model edits both with tool calls. The workshop shows this with a server, memory blocks, and two agents that message each other.

## Ideas the course can use
- Stateless unit, stateful system: "when you close the loop, you have to have some sort of mechanism for updating the state." The default is "appending to a list", and that is what breaks. (→ lesson 16)
- Two tiers: core memory in the window (small, always seen) and archival/recall stores outside, searched on demand; like a friend's name versus what you did on one day ten years ago. (→ lesson 16)
- "You can't know what you don't know": if a store sits outside the window, the model must be told it exists and how big it is (for example, "13 previous messages, search with this tool"). A note nobody knows about is no note. (→ lesson 16, → lesson 33)
- Core blocks have a size cap; when a write hits the cap, the model gets an error that tells it to move things out to the archive. A harness can force tidy-up through an error message. (→ lesson 16)
- Context cap as a design choice: keep the payload small (he gives 4K and 10K as examples) so calls stay fast, yet make the agent lose no memory; overflow evicts old messages to a searchable store and runs a summary. (→ lesson 16)
- Memory edits by the model are a typical failure: a model writes to the archive but does not search it next session, so "it doesn't know what it doesn't know". Fix: a rule that forces a search at each entry step. (→ lesson 18, → lesson 33)
- Loop control inverted: the agent must say "I want to keep going", not "I am done"; he says this derails less. (→ NEW: who owns the stop decision)
- A separate "subconscious" agent that only reads and writes shared memory blocks, to keep memory tools off the main agent. (→ lesson 17)
- Multi-agent as message passing: async send (receipt only, no wait) versus sync send and wait; removing the tool detaches the agent. (→ lesson 39)
- A plain-language contract for the model about its own window ("you have 128k, I will tell you at 100k") is the core trick. (→ lesson 16)

## Evidence and numbers
- "the agent has to say I want to keep going" [00:44:01] (supports: stop decision inverted).
- "if you go above like 12 15 tools you start to get degradation" [00:52:00 area, segment 00:51:49] (fact candidate on tool count; he says he is unsure for newer models; weak).
- "the way they chain is basically through heartbeat requests" [00:44:01].
- Context example: "on sonnet you'll wait like 10ish seconds" at 10k tokens versus "minutes" at 200k [00:25:13] (rough, spoken; do not use as a fact without a source).

## Against the course
- Lesson 16 presents compaction, notes and resets as choices the person or harness makes. Packer's thesis is the reverse: remove human design of memory and let the model manage it, "banking on the LM getting better" [00:37:40]. That fits lesson 24 (harness parts are guesses) and is worth naming there.
- Lesson 33 puts state in files for fresh windows; here state lives in a server database that outlives sessions. Same principle, different store.

## Usable material
- Prediction: the model wrote a fact into an archive, then a new session starts. Does it use the fact? (Not unless it knows to search.)
- Failure story for DIAGNOSIS: companion app remembers "boyfriend James", user says they split; the summary kept the old fact. Find the step where the work first went wrong (the missing write). Shown in the MemGPT paper screenshot [00:07:54].
- Non-code: a support agent whose customer facts live in a CRM; sync into a small note block at each run.
