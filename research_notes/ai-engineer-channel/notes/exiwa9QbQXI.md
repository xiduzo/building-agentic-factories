# The Software Factory: From Bug Report to Production Code — Davis Palmie, Factory
- id: exiwa9QbQXI · url: https://www.youtube.com/watch?v=exiwa9QbQXI · date: unknown (meta has none) · minutes: 19
- speaker / org: Davis Palmie, member of technical staff, Factory (vendor)
- substance: 3
- lessons: 42, 43
## Gist
The engineer moves from typing code to governing agents, and the agents are organised into a software factory: input signals (bug reports, alerts, feedback) in, production code out. Coding was never the bottleneck; review, repro, docs, tests and hand-offs between teams are. Start with one narrow, verifiable stage, build trust, and only then close the loop.
## Ideas the course can use
- Start with incident triage: agent reads an alert, pulls traces, posts a diagnosis; a human decides. Trust grows from correct diagnoses before the pipeline loops. (→ lesson 43)
- Closing the loop (tie output back to the input signal) is what gives organisational self-improvement. (→ lesson 42)
- Pillars: triage, plan, docs, code, review, test, roll out, monitor. Weakness in one weakens the system. (→ lesson 42)
- "Agent readiness" in eight pillars: validation, build, feedback loops (tests), docs, reproducible dev environment, modular code, observability, security scanning. Paving roads helps humans and agents. (→ lesson 42)
- Measure outcomes, not tokens: signal-to-production time, human intervention count, median time to repair, shelf life of code, cost per change. Token leaderboards are Goodhart's law. (→ lesson 44; → NEW: outcome metrics for a factory)
- Route each task to the cheapest model that is good enough ("not Einstein for algebra"). (→ lesson 46)
- Governance defined once, applied to all teams: cost of managing goes from linear to constant. (→ lesson 42)
## Evidence and numbers
- "the same performance on code review with GPT 5.2 as with the latest Opus models, but at half the price" [~00:07:00] (fact candidate: model choice per task; vendor claim, product names, review needed)
- Open-source alternatives "10 to 30x cheaper" [~00:07:00] (fact candidate, vendor claim)
## Against the course
- None found. Vendor pitch for model-agnostic, sovereign deployment.
## Usable material
- Diagnosis idea: a factory wired to count tokens instead of outcomes drifts into waste; the first wrong step is the metric.
- Non-code: pillars apply to a support or reporting factory (alert becomes ticket becomes fix).
- Explanation prompt: why start with triage and not full autopilot?
