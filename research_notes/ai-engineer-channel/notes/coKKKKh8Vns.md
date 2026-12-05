# How to run Evals at Scale: Thinking beyond Accuracy or Similarity — Muktesh Mishra, Adobe
- id: coKKKKh8Vns · url: https://www.youtube.com/watch?v=coKKKKh8Vns · date: n/a · minutes: 9
- speaker / org: Muktesh Mishra, Adobe
- substance: 2
- lessons: 51
## Gist
A survey talk: evals are the test suite of AI applications; start with data (small synthetic set, labelled, refined, several sets per flow); pick measures by application type; scale with caching and parallel runs; balance human review against automation; call it eval-driven development. Few specifics.
## Ideas the course can use
- Why evals: non-deterministic output, "what breaks if I change a prompt", which model or metric, trust and accountability for the customer. (→ lesson 51)
- Data first: start small and synthetic, label it by flow, refine continuously; one dataset is never enough, use one per flow. (→ lesson 51)
- No universal eval: Q&A uses accuracy, similarity, usefulness; code uses functional correctness against the real codebase; agents need trajectory evaluation and multi-turn simulation; tool calls check correctness. (→ lesson 51)
- Include positive and negative cases; cover every path of a multi-flow application. (→ lesson 51)
- Speed vs fidelity: human review gives fidelity, automation gives speed; process over tools. (→ lesson 51)
- Loop "measure, monitor, analyze, repeat"; "eval-driven development" as the analogue of test-driven development. (→ lesson 51)
## Evidence and numbers
- None.
## Against the course
- none found
## Usable material
- Prediction: match an application type (Q&A bot, code writer, multi-step agent) to the measure to use.
- Weak otherwise.
