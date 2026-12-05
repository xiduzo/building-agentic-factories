# Agentic Excellence: Mastering AI Agent Evals w/ Azure AI Evaluation SDK — Cedric Vidal, Microsoft
- id: J4vPq2i0QzE · url: https://www.youtube.com/watch?v=J4vPq2i0QzE · date: unknown (2025) · minutes: 20
- speaker / org: Cedric Vidal, Microsoft
- substance: 2
- lessons: 51, 31
## Gist
A tooling demo: compare models side by side on one prompt, build an agent, run it on a small dataset, then scale with built-in evaluators (relevance, coherence, groundedness, fluency, similarity, safety) that score 1 to 5 against a threshold. The general ideas are small: start evaluating at the start, spot-check before scoring at scale, and set the threshold by audience.
## Ideas the course can use
- Evaluate from the start of the project, "the sooner the better". (→ lesson 51)
- Order of work: pick a model by reading outputs side by side; evaluate the whole agent on a few cases; then automate at scale. Averages hide specific failures, so cherry-pick examples first. (→ lesson 51)
- Four layers of safety: model and platform protections, system message and grounding, user experience, and application-layer mitigations. "The foundation model is just one part." (→ lesson 51; lesson 52)
- Thresholds depend on the product: a game and a children's app accept different levels of violent content. (→ lesson 51)
- Manual thumbs up/down on outputs can be exported to a dataset and reused. (→ lesson 51)
## Evidence and numbers
- none beyond demo outputs; scores run 1 to 5 with a configurable pass threshold [00:16:04].
## Against the course
- none found.
## Usable material
- Lever idea: move the strictness threshold of a safety check and see what passes (game vs kids' product).
- Anecdote: the agent found the attendee count by following a link from the event page to a second page, i.e. it combined sources unprompted.
- Otherwise low value; a product demo.
