# How Windsurf writes 90% of your code with an Agentic IDE - Kevin Hou, Windsurf
- id: bVNNvWq6dKo · url: https://www.youtube.com/watch?v=bVNNvWq6dKo · date: n/a (not in meta; AI Engineer Summit, Feb 2025) · minutes: 21
- speaker / org: Kevin Hou, Windsurf (Codeium)
- substance: 2 (product pitch with three design principles)
- lessons: 6, 53
## Gist
A pitch for an agent-driven editor, built on three principles: a shared timeline of what both the user and agent do, remembered preferences, and a design that improves as models improve (they removed chat and manual context mentions).
## Ideas the course can use
- Shared timeline: user and agent actions go in one record, so the agent never undoes your change or works from stale file state. (→ lesson 53)
- Risky commands: the model judges safe or unsafe and asks the human only for something like a delete; allow and deny lists. (→ lesson 53; → lesson 9)
- Memory the agent writes itself from use, plus explicit "remember this". He says a rules file is "a crutch". (→ NEW: durable memory vs rules file)
- Scaffolding built for weak models (indexes, manual mentions, validators) becomes dead weight; remove it as models improve. Same theme as the Ramp talk. (→ NEW: retire scaffolding)
## Evidence and numbers
- "4.5 billion lines of code" in three months [00:05:43] (vendor claim)
- "90% of the code ... generated with Cascade" vs "20 30%" for autocomplete [00:19:33] (vendor claim; skip)
- "16 nights" of pager duty in 90 days [00:06:02] (anecdote about capacity)
## Against the course
- Claims "99% of rules file content will be inferred by end of 2025" [00:14:57]. If a lesson stresses written rules, note this is a vendor prediction, not evidence.
## Usable material
- Non-code: none. Diagnosis idea: agent edits an outdated file because the user's edit was not in its record.
