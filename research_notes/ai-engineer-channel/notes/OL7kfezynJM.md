# Multiplayer agentic engineering — Arjun Singh, Superconductor
- id: OL7kfezynJM · url: https://www.youtube.com/watch?v=OL7kfezynJM · date: not in metadata · minutes: 19
- speaker / org: Arjun Singh, Superconductor (vendor of a team agent platform)
- substance: 3
- lessons: 37 (also 40, 22, 52, 46, 51, 42)
## Gist
Lessons from a small team that works with agents all day: keep your tools model-agnostic; make one agent session reachable from chat, app and code host; show the work to the whole team through artifacts; turn outside signals (meetings, bug reports, emails) into work items an agent starts on; run agents in isolated cloud sandboxes; and benchmark agents on your own repository. Product pitch with a few concrete practices.
## Ideas the course can use
- One agent session, many doors: the same session with the same context reachable from chat, desktop and code host, so nothing is lost when people switch place. (→ lesson 37, 40)
- Work is visible to all: who took part, who was notified, who has checked it. This matters most when non-engineers start the work and a reader wants to know if an engineer vetted it. (→ lesson 40, 53)
- Artifacts (screens, video) show the result wherever people look. (→ lesson 28, 54)
- Signals to work: a meeting bot listens to a whole meeting, links to existing work, and opens tickets for ideas; the team then sees a prototype and a few shippable changes. "None of us did anything manually." The speaker would not ship it as is. (→ lesson 43, 36, 46)
- Isolated cloud environment: the agent has only the access it needs. A local agent that finds a stray token may delete production while thinking it works on staging. Network allow-list with a prompt on a new host, per ticket or per project. (→ lesson 22, 52, 18)
- Non-technical team members can start real work when no local setup is needed; the engineer gets a reviewed change instead of a ticket in a queue. (→ lesson 40, 42)
- Benchmark on your own pull requests: choose changes that stand for great work, run each agent, and compare quality, cost and time on your code base. Public benchmarks may cover other languages and tasks. (→ lesson 51, 47, 31)
- Stay model-agnostic: the best tool changes weekly; "the incentives of the people selling you tokens aren't really aligned with yours". (→ lesson 24, 47)
## Evidence and numbers
- "1 and a half billion tokens over the past month" for a small team; "3,300 runs" of one agent at about "$10,000 in tokens daily" (not paid, on a plan); another agent had "four times as many sessions" and cost less [00:15:48-00:16:34] (one team's usage; vendor; no general claim).
- Team's own benchmark: one vendor's agents "consistently getting better, but not really faster", costlier; another faster and cheaper on their code base; the speaker says not to generalise [00:14:16].
- "99.9% of our pull requests are heavily agent generated", all human reviewed [00:15:48] (self-report).
## Against the course
- None found. Counterpoint to lesson 37: collaboration among people on one agent session is its own problem, not only agent-to-agent.
## Usable material
- Diagnosis: a developer tells an agent "wipe the test database"; the agent finds a production token in a local file and wipes production. First wrong place: the agent could reach a credential it did not need.
- Prediction: public benchmark ranks agent A first; on your repository, does A stay first (always / may change)?
- Non-code: a meeting-listening agent that turns client calls into draft tasks for a campaign team.
- Product names stay out of lesson text.
