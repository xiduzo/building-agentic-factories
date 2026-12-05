# Scaling Agents on Kubernetes with acpx and ACP — Onur Solmaz, OpenClaw
- id: VaS2h-dY1-4 · url: https://www.youtube.com/watch?v=VaS2h-dY1-4 · date: unknown · minutes: 19
- speaker / org: Onur Solmaz, OpenClaw maintainer (and a startup, TextCortex)
- substance: 3 (a few good ideas on turning repeated manual steps into workflows; some tool detail)
- lessons: 37, 39
## Gist
A very busy open-source project receives hundreds of pull requests a day, many written by people telling their own agent "please fix". Slop cannot be merged and should not be thrown away: it is feedback. He automates what a maintainer repeats by hand (find the intent, judge the fix, check conflicts, run review, make checks pass) as a workflow graph driven by a standard agent-to-client protocol. He then argues for one disposable agent per task, each on a full computer.
## Ideas the course can use
- Low-quality changes are data about where users are in pain; categorise, do not discard. (→ 39)
- "Automate the automator": when you notice you repeat the same questions to an agent ("what is this? is it the best fix?"), turn them into a workflow. (→ 37, → 39)
- The mechanical work (conflicts, checks, a first review) should be done before a person sees the change. (→ 39, → 48)
- A workflow as "standard operating procedure for agents": a graph of steps with structured outputs (reproduce the bug, judge the fix, review loop). (→ 37)
- A loop of agent review and refactor is fine when it finds shallow faults; do not let it design; send fundamental refactors to a human. (→ 48)
- Telephone game: one agent telling another agent what to do loses the exact wording; a structured protocol removes the retelling. (→ 37)
- Protocols differ: tools for a model, a person-to-agent client protocol, an agent-to-agent protocol. Pick by which adapters exist. (→ 37)
- One disposable agent per task, each with a full machine, state synced, any harness can sit inside; wasteful but a better unit. (→ 37, → 45)
## Evidence and numbers
- "over 60 [thousand] PRs total ... 300 to 500 per day on average are open" [00:07:34] (transcript unclear on the unit; check before use)
## Against the course
- none found. Tension: he trusts loops of agent review for shallow bugs, while other talks warn about loops that make slop.
## Usable material
- Non-code: a grants office gets hundreds of badly written applications; the first steps (find the intent, check eligibility, check conflicts of interest) are the same workflow.
- Prediction: when ten thousand people can open requests, which step becomes the bottleneck? (judging and balancing wants)
- Failure: weak (no incident); the "telephone game" is the closest.
