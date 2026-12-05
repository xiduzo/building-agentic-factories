# We Mapped 115 Microservices for Our Coding Agents — Kamalakannan Nandagopal, Postman
- id: k2ClBT4aqAg · url: https://www.youtube.com/watch?v=k2ClBT4aqAg · date: unknown · minutes: 17
- speaker / org: Kamalakannan Nandagopal, staff engineer, Postman (API platform)
- substance: 4
- lessons: 46, 15
## Gist
In a company with over 150 services, coding agents do well on one project but badly on questions that cross services. The team built a graph of all services, endpoints, call links and data flow, each fact tied to a line of code or a real production trace, and measured it against plain code search on evals taken from real pull requests. The graph helped most for impact questions and API redesign, and failed once it went stale.
## Ideas the course can use
- Agents shine on a new project or a fix inside one project; production is many services, versions, and repos, so the agent's view must be widened. (→ 46)
- Where to put knowledge: written docs, skills or tool servers, or agent memory. Problems: docs written and kept only by a model "degrade exponentially over time" (he cites research, no name) so a person must curate; skills are "only as good as the context provided"; agent memory is per user and has no standard for sharing across a team. (→ 15, → 16, → 46)
- Another team's lesson reused: sales agents already had a "retrieval plus graph" layer built from many data sources into structured data. Borrow it. (→ 15)
- Rule: every fact in the graph is grounded in "a hard truth", a line of code or an exact production trace. (→ 15, → 41)
- Evals from real history: take real PRs, record what the developer tried and what happened, and use that as ground truth. Compare three setups on a score (0-5) and tokens used: graph agent, generic agent with code search, generic agent with the graph as a skill. (→ 41, → 47)
- Results by task type: finding the right API (graph beats search, small gap between agents); API redesign (the graph agent found the true shapes consumers used; the generic one with the skill "gives up after enough turns and waits for the user"); impact assessment (better quality at half to a third of the tokens). (→ 46, → 47)
- 75% of PRs in the top 10 repos affected an API, so cross-service questions are common. (→ 46)
- By-product: once you have the graph, new questions become cheap, such as a whole-architecture review; the agent found dependency cycles, risky long migrations, single points of failure, blind spots in telemetry. (→ 46)
## Evidence and numbers
- "more than 150 microservices" [00:00:12]; title says 115 [title]; the speaker's number and the title disagree (do not use either as a fact).
- "almost 75% of the PRs had some effect on the APIs" [00:12:31] (their top 10 repos).
- Impact tasks used "almost half or even one third" of the tokens [00:11:00] (their evals).
## Against the course
- none found. His stance that model-written docs rot supports the course's view that humans curate, and is a point for the context lesson.
## Usable material
- Failure story, first-hand: a free-form JSON field added at the last minute with a to-do to add a schema in two weeks; two weeks later it held 15 attributes passed by up to ten services and nobody knew the shape [00:09:29]. Strong DIAGNOSIS seed: the first wrong step is accepting a free-form field to ship on time.
- Failure story, first-hand: the impact eval failed (score down, tokens up) because new consumers appeared between writing the eval and running it. A stale context graph "immediately leads to a loss of trust ... and lack of usage" [00:12:31]. Diagnosis: the stale index, not the model.
- Non-code analogue: any shared reference (a price list, a policy index) that goes out of date.
