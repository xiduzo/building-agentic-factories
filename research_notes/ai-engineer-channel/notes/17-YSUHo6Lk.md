# Building Blocks for Uber's Software Factory — Uday Kiran Medisetty & Adam Huda, Uber
- id: 17-YSUHo6Lk · url: https://www.youtube.com/watch?v=17-YSUHo6Lk · date: unknown · minutes: 17
- speaker / org: Uday Kiran Medisetty and Adam Huda, Uber
- substance: 4
- lessons: 55, 44, 46
## Gist
A large company describes six shared building blocks (a model gateway, a tool gateway, places for agents to run, a skills marketplace, a context graph, an assistant that packages them) and then walks one feature from idea to maintenance through them. The numbers are large-scale and self-reported; the structure is the useful part: shared layers, checks moved earlier, and bounded maintenance loops.
## Ideas the course can use
- Gateway for models: one endpoint; identity, redaction of personal data, safety checks with a strict time bound; every request attributed to user, project and team, which gives spend views and guardrails and audit traces. (→ 22, → 41, → 52)
- Gateway for tools: internal APIs turned into agent tools by a crawler; one way to install, tokens exchanged centrally; token tax of many tools cut by one entry point that discovers tools, by a command-line form that keeps responses out of context, and by small generated scripts. (→ 46, → 22)
- Ready environments: pre-provisioned, with repositories snapshotted and the search index built, so an agent starts in seconds; one environment across all repositories as roles blur. (→ 45, → 47)
- Skills as a managed product: duplication, poor discovery and weak quality led to a marketplace with lint and automated review, default installs by role, and traces and evals fed back to authors. (→ 36, → 46)
- Context graph: agents spent tokens finding where a service is, who owns it, which pattern to follow, across 20-30 systems; one graph of how the company runs cut tokens, turns and latency in tests. (→ 46, → 44)
- Checks move earlier: from the outer loop (CI, review) to the inner loop (screenshot compared to the design, front end against back end), and "self-healing" CI. A cheap model reviews in the inner loop, a strong one in the outer loop. The pull request carries a table of checks passed so the human reviewer knows what was done. (→ 33, → 55, → 27)
- Stop at a draft: do not push to CI until the feature has been validated, to avoid load. (→ 47)
- Maintenance as managed loops: flag cleanup after an experiment, on a schedule when CI has room, with a cap on diffs landing Monday morning; reviewers' accept or reject becomes label data. Not thousands of unbounded loops. (→ 55, → 57, → 31)
- Next limits: CI capacity, how many experiments can run, and decisions: "not can we build, but should we build". (→ 41, → 54)
## Evidence and numbers
- "more than 70% of our PRs now either by local or cloud agents"; twice the lines per engineer year on year [00:00:20] (fact candidate, company claim)
- "250 automated migrations", 9 million lines [00:00:50] (company claim)
- Gateway: 800+ projects, over 100 million model requests per day; checks "under 100 milliseconds" [00:03:00] (company claim)
- Tool savings: "more than 40% fleetwide" [00:05:30] (company claim)
- 2,500 skills, 20,000 skill executions per day; context graph 40 million entries, 150 node and edge types [00:08:00] (company claims)
## Against the course
- None found. It is a counterexample to "start small": a decade of repository and build work came first ("investments we made over the last six years" in monorepo and build tooling).
## Usable material
- Non-code walk-through: idea in chat, market research, requirements, two design variants for an experiment, build, validate, ship, clean up the losing variant later. Good for a lesson 55 figure.
- Diagnosis: many skills written twice, weak ones used by agents. First wrong: no shared catalog or review.
- Prediction: add a second feature-flag cleanup loop on Monday morning; what limit does it hit (reviewer attention)?
- Lever: share of checks run in the inner loop versus the outer loop.
