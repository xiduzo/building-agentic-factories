# Exposing Agents as MCP servers with mcp-agent — Sarmad Qadri
- id: uFPAtKIN-FQ · url: https://www.youtube.com/watch?v=uFPAtKIN-FQ · date: unknown (2025) · minutes: 18
- speaker / org: Sarmad Qadri, CEO, LastMile AI (author of the mcp-agent library)
- substance: 3
- lessons: 10, 39
## Gist
Most connectors just wrap an existing web API one-to-one, but a connector can itself be an agent. If agents are exposed through the same standard link as tools, one agent can call another with no new glue, and they can run elsewhere as long-running, resumable workflows. He walks through the simple agent patterns (loop with tools, generator plus evaluator, fan-out and fan-in, planner with workers) and a demo that grades a short story.
## Ideas the course can use
- Agent patterns in order of complexity: tool-using model in a loop; generator plus evaluator in a loop; fan out to sub-agents and aggregate; planner assigns tasks to workers then synthesizes. (→ lesson 39)
- Agent as a service: an agent offered through a connector can be called by a client or by another agent, so multi-agent teams compose over one link. Benefits named: composable, reusable anywhere, scalable because compute is separate from the caller. (→ lesson 39, 10)
- Agents are asynchronous workflows: pause, resume, retry, wait for a human, start from a webhook or a schedule, not only from a chat. Close the chat and the run continues; poll for status later. (→ lesson 39, NEW: runs that outlive the chat)
- Complexity moves into the model ("chain of thought... shifting left into the inference layer"), so simple patterns plus standard links go far. (→ lesson 4)
## Evidence and numbers
- Demo workflow was "about 100 lines of code" with finder, writer, proofreader, fact checker, style enforcer and an orchestrator [00:14:30] (anecdote)
- "2025 is the year agents hit production en masse... high impact use cases stalled in proof of concept" [00:02:30] (opinion)
## Against the course
- Nuance for lesson 39: the planner here decides the steps at run time, the plan is not fixed by a person. Course lesson may favour fixed handoffs; check wording.
## Usable material
- Non-code: grade a student story on proofreading, facts and style against a style guide, then write a report. A fine non-code worked example for planner, workers and a writer.
- Prediction: "The user closes the chat while the run is in progress. What should happen?" (run continues and status can be polled)
