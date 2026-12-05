# Infra that fixes itself, thanks to coding agents — Mahmoud Abdelwahab, Railway
- id: Q5IVm_CxN2w · url: https://www.youtube.com/watch?v=Q5IVm_CxN2w · date: unknown · minutes: 18
- speaker / org: Mahmoud Abdelwahab, Railway (a hosting platform)
- substance: 3
- lessons: 44, 57
## Gist
A recorded demo of a loop that goes from a detected production problem to an open pull request. A scheduled durable workflow reads the app's layout and metrics, pulls logs for services that break a threshold, has a model write a plan, and hands the plan to a coding agent running as a server, which opens a PR with root cause and fix. A person only reviews the PR.
## Ideas the course can use
- The alert is not the work: a threshold alert tells you something is wrong, but you "still have to do the investigation yourself" through logs, metrics and traces. Move the investigation into the loop and hand the person a PR. (→ 57, → 44)
- Look at a slice of time on a schedule instead of reacting to a single threshold hit: a spiky load can pass 80% CPU and still be fine. (→ 57)
- Quiet problems exist: a service with normal CPU and memory but very slow database queries and a high error rate looks "not too alarming" in the metrics but is a bad user experience. (→ 57)
- Gather more context before acting: logs (build, deploy, HTTP), the architecture, and even the status pages of upstream providers, so that the right answer may be "wait it out". High usage with clean logs means you are just successful. (→ 57, → 28)
- Pipeline shape: detect, collect context, write plan, hand to agent, open PR. Each step is its own durable step; a step that succeeded is cached, so a retry after a failed database write does not redo the transcript or the summary. (→ 45)
- Agent as a server: the same agent runs headless in a container with the tools it needs (git, the code hosting command line); the workflow is the client. (→ 42)
## Evidence and numbers
- Example figures shown in the demo: error rate 94%, memory 31.96 of 32 GB [00:00:00, 00:12:56] (staged demo values, not claims).
## Against the course
- none found. He wants the human reduced to "review a PR and say looks good to me"; a lesson on review should warn that the plan written by a model is also unchecked.
## Usable material
- Seeded demo faults can seed a prediction or diagnosis set: (a) a memory leak, memory rising until crash; (b) a slow query: normal CPU, normal memory, high latency, moderate errors. Learner picks which metric first shows the fault.
- Non-code analogue: a monitoring job for a business process (late deliveries) that opens a draft fix instead of an alert.
- No first-hand failure story beyond the demo.
