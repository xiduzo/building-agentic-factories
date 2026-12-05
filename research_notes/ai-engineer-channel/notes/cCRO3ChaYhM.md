# Platforms for Humans and Machines: Engineering for the Age of Agents — Juan Herreros Elorza
- id: cCRO3ChaYhM · url: https://www.youtube.com/watch?v=cCRO3ChaYhM · date: unknown · minutes: 21
- speaker / org: Juan Herreros Elorza, team lead of the cloud-native team, Banking Circle (cross-border payments)
- substance: 4
- lessons: 46, 52
## Gist
A platform team's guide to making an internal platform usable by agents. Core point: the old pain points of a new developer (copy a pipeline, ask a colleague, wait for another team) are "impossible for a machine" and so show up sharply once agents arrive. "Best practices are still best practices."
## Ideas the course can use
- The story of the new developer: builds the app, then copies a pipeline that fails with an error unrelated to the app, asks a colleague, asks the infrastructure person, deploys, then learns a database and storage are also needed, and waits a week. For an agent this chain of people is a dead end. (→ 46, → 52)
- Self-service with no person in the path, and truly so: "if it requires fetching building blocks from five different places ... it's not really self-service" [00:06:18]. (→ 52)
- Put an API under everything: discoverable, schema-validated (the agent only sends what can work), with authentication so the agent uses a person's credentials or its own. A command line or tool server can wrap it. (→ 52, → 14)
- Fail early: validate locally, do not make the agent push and wait minutes for a workflow to fail. (→ 44)
- Tell the agent exactly what to do and how it knows it has succeeded; observability must be available as API or command line, because agents do not look at dashboards. This lets it "close the loop". (→ 41, → 44)
- Documentation: next to the code for small repositories; a central, API-readable place for platform docs rather than whole web pages; agent instruction files (general plus per project); skills for conventions. (→ 16, → 46)
- Welcome contributions to the platform, since agents lower the entry barrier; but you own the maintenance, so keep hard guardrails (policy) for what must never happen and markdown guidance for what you want. (→ 52, → 41)
- Measure before and after: delivery measures, reliability, number of support requests (does self-service reduce them, or does a confusing design raise them?), developer satisfaction. (→ 48)
- "Use AI as the excuse" to finally do the best practices the organisation resisted. (→ 53)
## Evidence and numbers
- Company processes "over 1 trillion euro per year" for "over 700 regulated financial institutions"; "more than 250 people" build technical systems [00:00:00] (company description; not needed).
## Against the course
- none found. He says nothing new beyond best practice, which supports a lesson that the factory's setting matters as much as its agents.
## Usable material
- Strong DIAGNOSIS candidate (told as fictional, based on experience): a pipeline copied from a colleague fails with an error that has nothing to do with the app; first wrong step is "deployment knowledge lives in a person". Non-code analogue: any process whose steps live in people's heads.
- Prediction: "The agent needs a database. What does it do if the only way is to ask a person next week?"
