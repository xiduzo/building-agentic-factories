# Building on the Codex Harness — Dominik Kundel, OpenAI
- id: 9WiBJRO84yY · url: https://www.youtube.com/watch?v=9WiBJRO84yY · date: unknown (not in meta) · minutes: 18
- speaker / org: Dominik Kundel, OpenAI (developer experience, Codex)
- substance: 3
- lessons: 5, 6
## Gist
A pitch for a protocol that wraps an open-source harness, so builders put their own interface on it instead of writing a harness. He shows the message flow, the main customisation points (extra instructions and extra tools) and three tips. Most of it is product detail; a few points about tuning a shared harness carry over.
## Ideas the course can use
- The harness can be a separate component behind a protocol; many front ends (app, editor plugins, a game) drive the same one. (→ lesson 5)
- Extend, do not replace, the base instructions: they are tuned per model and "in distribution"; appended instructions keep that work. (→ lesson 5)
- Tools can be marked deferred and found by a tool search, so they do not fill the context window. (→ lesson 5, 6)
- Per-session limits are set in the harness: model, network access, which files may change. (→ lesson 6)
- Ship your own copy of the harness, not the user's installed one, to avoid version breaks. (→ NEW: pin the harness version)
- One-shot script runner versus a full client: scripts suit CI jobs; many parallel threads or a custom evaluation run need the full protocol. (→ lesson 5)
## Evidence and numbers
- "over 120 so different client messages" in the protocol [00:05:29] (product detail, ages fast; not a fact for lessons).
- Protocol changes between versions, so bundle one [00:09:41].
- Code and protocol are open source under a permissive licence [00:01:37-00:01:57].
## Against the course
- none found.
## Usable material
- Non-code: none; the Doom demo shows the harness is interface-neutral (a game, not a chat).
- Explanation prompt: why is it risky to write your own system prompt for a model you did not tune it for?
- Recall: what do you gain by marking a tool as deferred?
