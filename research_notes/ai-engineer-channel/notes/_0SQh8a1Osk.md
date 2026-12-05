# Don't Vibe Code Your Agent Infrastructure — Akshat Bubna, Modal
- id: _0SQh8a1Osk · url: https://www.youtube.com/watch?v=_0SQh8a1Osk · date: unknown · minutes: 18
- speaker / org: Akshat Bubna, CTO, Modal (a sandbox and compute platform)
- substance: 3
- lessons: 22, 9, 45, 41
## Gist
A tour of what an agent needs from its infrastructure: a workspace with all its materials, state that persists while compute sleeps, elastic resources, shared files, controlled network access, and logs the agent can read. Built from customer examples, including an accounting agent that waits days for a person. Closes with a vendor argument: do not build this yourself.
## Ideas the course can use
- Separate the brain (the harness loop) from the hands (the place tool calls run), for security and isolation. (→ 22, → 18)
- A workspace holds everything one job needs: for code, repo, dependencies and services; for accounting, documents, work papers and scripts; for games, engine and assets. (→ 46)
- Persistence while the agent waits on a person: the accounting agent stops when it asks the accountant, and starts again days later from the saved state, with no compute running in between. (→ 45, → 36)
- Different kinds of saved state: whole disk, one folder, or a shared volume. (→ 45)
- Resources vary a lot between runs and within one run; sizing for the peak is wasteful. (→ 41, → 47)
- Inject credentials so the agent cannot see them; allow-list by domain is often not enough, so teams add a small proxy that allows only certain paths or operations. (→ 22, → 52)
- Agents need logs, metrics and budget view of their own runs to retry with new settings. (→ 6, → 31)
- Shared files are how sub-agents and people collaborate on the same work. (→ 40)
## Evidence and numbers
- Per-cell agents: a spreadsheet where "every cell is backed by a different agent" [00:01:00] (non-code example)
- Internal coding agent "pushes almost every single PR" at one fintech [00:04:10] (fact candidate, vendor claim)
- Provisioning for peak would need "like 15 CPU cores and 15 gigs of RAM for every sandbox" [00:07:00] (supports elasticity)
- "20 million snapshots a week", "10,000 sandboxes a second" for a personal assistant workload, lasting 2 to 3 minutes [00:13:30] (vendor claims)
- Reasons not to build your own: reliability, security, scale [00:12:30]
## Against the course
- Pets to cattle to "an ocean of microbes": he says treating agents as identical scaled copies is limiting, as agents make their own environments [00:16:00]. Nuances lessons that treat workers as fixed, uniform units.
- Pitch frame: "great primitives let your agents do more" favours capability over limits; lesson 22 stresses limits.
## Usable material
- Non-code: finance analyst agent per portfolio company; accounting agent waiting days for a reply (good for lesson 45 prediction: what must be saved?).
- Prediction: the sandbox has only a domain allow-list for the code host; can the agent still delete a repo? (yes, path rules are needed).
