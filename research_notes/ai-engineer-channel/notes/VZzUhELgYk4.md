# The Devops Engineer Who Never Sleeps - Diamond Bishop, Datadog
- id: VZzUhELgYk4 · url: https://www.youtube.com/watch?v=VZzUhELgYk4 · date: unknown (not in meta) · minutes: 16
- speaker / org: Diamond Bishop, Datadog
- substance: 2
- lessons: 56, 44, 51
## Gist
Datadog describes two agents in private beta: an on-call agent that starts when an alert fires, reads the run book, forms and tests hypotheses with logs, metrics and traces, suggests a fix and writes the postmortem; and a software-engineer agent that proposes a code fix and test for errors. The lessons are about evals first, task scope, team shape and observability of the agent itself.

## Ideas the course can use
- An alert-triggered agent that orients itself (reads the run book, the alert), then loops: hypothesis, test, validate or drop. The loop is the same as a human on-call. (→ lesson 6)
- The human needs to see why: each hypothesis, evidence, and which run-book steps ran, "like a junior engineer" you can question. Trust is earned by inspection. (→ lesson 53)
- Scope as "jobs to be done", vertical task agents instead of one general agent; each step measurable and verifiable. Domain experts act as design partners and task verifiers, not as people who write the rules. (→ lesson 51, 56)
- "Start by thinking deeply about your eval": demos are easy, verifying over time is hard. Offline, online and living eval sets. (→ lesson 51)
- Agent graph view: a run has hundreds of calls; a graph with a red node shows where it failed. Observability of the factory itself. (→ lesson 53, 44)
- The agent also writes the postmortem, so a result is ready in the morning. (→ lesson 44, station after the work)
- Do not tie to one model: general methods that use better off-the-shelf models win ("bitter lesson at the application layer"). (→ lesson 4)

## Evidence and numbers
- "agents surpass humans as users in the next five years" [about 00:12:00] (speaker's guess, not a fact; people say 1 to 10 years)
- AI at the company since "2015 or so" (company history, low value).

## Against the course
- none found. The finance line (lesson 56) is not touched; this is the ops domain.

## Usable material
- Non-code analogue for lesson 56: an alert-driven investigator for late payments that tests hypotheses before escalating.
- Diagnosis candidate: a demo that "looks like it works" but nobody can verify; the fault is the missing eval at scoping time.
