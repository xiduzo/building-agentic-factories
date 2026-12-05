# How I Learned to Stop Worrying and Love the Sandbox — Matt Brockman, E2B
- id: fz6-NS7qpZc · url: https://www.youtube.com/watch?v=fz6-NS7qpZc · date: unknown (2026) · minutes: 60
- speaker / org: Matt Brockman, engineer, E2B (sandbox vendor)
- substance: 2
- lessons: 22, 41, 45, 37
## Gist
A hands-on workshop (a capture-the-flag with levels) on running many sandboxes. Much of it is typing Linux commands and fixing stuck setup, so the transcript is thin. The general parts are the sandbox life cycle, leaked processes, assigning one sandbox per user, and read-only versus write areas of the disk.
## Ideas the course can use
- Pause and resume keeps memory and disk, so the agent "doesn't know the time has passed" and finds things as it left them. Fewer errors after a long wait. (→ 45, → 36)
- A saved template can be copied many times: 200 attendees started the same prepared state. Fork one state into five experiments in parallel. (→ 37, → 41)
- Life cycle trade-off: long limit while a task runs (the length is unknown), then a very short idle timeout, so sandboxes free up. Speed versus cost: running is fast, paused is cheap. (→ 41, → 47)
- Leaked background processes pile up in reused sandboxes; "a lot of sandbox management ends up being killing orphans". Also lost sandboxes that nobody tracks. (→ 22, → 45)
- Round-robin handout is naive; keep a map from user to sandbox, ideally in a database, to rerun in the same one and to audit. (→ 40, → 53)
- Problems change with count: with two sandboxes you debug behaviour; with thousands you fight logging, tracking and quotas. (→ 41)
- Give the agent write access only to a runtime area, with a template area read-only; usually written in an agent instruction file. (→ 22, → 12)
- Network rules and secrets: if the sandbox has real secrets, limit what it can send out; dev keys make it easier. "Ease versus security." (→ 22, → 52)
- Throw away and reload: a broken sandbox is fixed by reloading the snapshot. (→ 22)
## Evidence and numbers
- "we just made I don't know 200 copies of this thing" from one template [00:16:55] (anecdote)
- A runaway process at "99.7% of our CPU"; a disk-fill file of 512 MB [00:19:15], [00:27:30] (workshop levels, no general claim)
## Against the course
- Instruction file for write limits ("normally this will go into your agents.md") [00:48:30] conflicts with lesson 12, which says instruction files are advice; a harness rule is what enforces it. Worth noting in 22.
- He tells people to review what the AI writes while admitting he does not [00:18:30].
## Usable material
- Lever idea: idle timeout versus cost and wait time for users who come back in 10 minutes.
- Diagnosis: sandbox slows down after days of reuse; first wrong step is processes left running when work ended.
- Non-code: one saved workspace per client, resumed on their next visit.
