# I Run a Fleet of AI Agents Across Three Machines. Here's What Broke. - Kyle Jaejun Lee, KRAFTON
- id: 4kYl2_mqmnQ · url: https://www.youtube.com/watch?v=4kYl2_mqmnQ · date: unknown · minutes: 9
- speaker / org: Kyle Jaejun Lee, KRAFTON (AI platform engineer; a personal setup)
- substance: 5 (first-hand list of failures from one real fleet, each with its fix)
- lessons: 37
## Gist
One person ran four to six agent contexts by hand and became scheduler, memory and reviewer at once. He built a hierarchy (CEO, VP, manager, worker) with scoped context, state in files on disk, a single approval gate, and then moved to three machines. He lists five breaks on one machine and four on many, and says the open problem is placement, which Kubernetes already solves.
## Ideas the course can use
- The human is the bottleneck: with several live contexts you become scheduler, memory and reviewer. Separate context like a company does: each layer sees only its slice; results flow up; you review only the top. (→ 37)
- Keep state in files, not in the model's window. Per agent: mission, status, a handoff folder; shared context in a shared place; machine-bound state apart. (→ 37, → 33)
- Reset instead of compact: clear the context, then read back the handoff and history files the agent wrote. Compaction is slow, you cannot choose what survives, and what it drops is gone. (→ 33, → 20)
- Review gateway: a layer that wants to act submits a plan and blocks until approved; approval fires the work. One inbox. (→ 49)
- Single point of control must not be a thing that sleeps; the gate lives on an always-on box. (→ 37)
- Declare needs, not placement: an agent states what it needs, a scheduler decides where it runs. (→ 37, → 39)
- Shared context changes only through a pull request; machine state stays separate, to stop silent divergence. (→ 37)
## Evidence and numbers
- Fleet: three machines, one laptop and two always-on Linux boxes [00:00:00]; context counts "four, five, six" [00:01:06]. A single setup; no measures.
## Against the course
- Nuance for a lesson that recommends context compaction: he rejects it for resets from files. Not a contradiction of a lesson on state outside the window.
## Usable material
- Strong DIAGNOSIS candidates (five breaks on one machine):
  1. The orchestrator does the work itself instead of dispatching to workers. Fix: make dispatch the only path (a command-line tool the skills call).
  2. Managers spawn so many worker panes that the panes are too small to read, so even the capture command returns nothing.
  3. Out of memory: sessions and helper processes pile up until swap is full.
  4. Git credentials collide; credential A bound to workspace B. Fix: a separate environment per workspace.
  5. The laptop loses power; every job in flight dies. Fix: a boot command, possible because state is in files.
  Also: could not remember which machine a feature was built on (fix: one place to route from).
- Prediction: if you add a second approval inbox on each machine, what returns? (many inboxes again)
- Non-code: a team lead of agents handling a campaign; same hierarchy and gate.
