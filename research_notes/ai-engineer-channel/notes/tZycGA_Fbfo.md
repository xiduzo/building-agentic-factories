# Paving the Road to Production: Governed Enterprise AI Agents — Harish Gaggar, Credit Karma
- id: tZycGA_Fbfo · url: https://www.youtube.com/watch?v=tZycGA_Fbfo · date: 2026-11 (approx) · minutes: 29
- speaker / org: Harish Gaggar, senior staff engineer, Credit Karma (Intuit)
- substance: 4 (a concrete "paved road" platform for many agents; a good picture of what a governed factory floor holds)
- lessons: 18, 53
## Gist
Agents fail in production because foundation controls are missing. His answer is a platform, not an agent: registering every agent, generating a repository with the same memory, tracking, privacy and context-trimming pieces, a gateway that authenticates every tool call, reviewed tool servers, and monitoring. Writes and sensitive actions go to a person.
## Ideas the course can use
- A "paved road": register the agent, a portal creates a repository with consistent building blocks (agent framework, memory, tracking and evaluation, privacy blocking, context trimming) plus a workload identity, a memory table, tracking tables and a secret store. Developers get these by default. (→ 45, 53)
- Release path: local run, pull request with two approvals, central agent registry, container build and image scan, security approval, deploy to a namespace where the identity binding already exists. (→ 44, 53)
- Gateway rule: no direct access to tools; every call authenticates at a central gateway, which passes the user's token to a tool server, which returns only data within the user's scope. Tool servers reviewed by the security team before production; filters, limits, blocked fields. (→ 10, 18, 52)
- Graph per request: interpret, classify (read, change, delete, sensitive), plan, fetch evidence, check policy, then read-only runs and is logged, but write or sensitive actions wait for a person; approved or rejected, both are logged. (→ 18, 19)
- Checkpoints: each question makes a thread; each run records its path through the nodes and saves state, so a run can be restored and inspected later. (→ 45)
- Two levels of watching: gateway level (authentication failures, slow tools, rejects) and agent level (query, answer, model, cost, eight quality checks per run, each tool call, step path). With many agents, aggregate for a return-on-investment view. (→ 31, 47, 53)
- Privacy block at the door: detect secrets and personal data on input and redact above a severity threshold, so they never reach the model, memory or traces. (→ 18, 52)
- Context trimming: cut to a token limit, re-rank, de-duplicate, compress. (→ 15, 47)
## Evidence and numbers
- Same query 24,000 tokens, then 2,400 with trimming on; second case 24,000 to about 1,500; "in most of the cases ... 70 to 78%" saved [00:25:27–00:27:04] (own demo; fact candidate with caution).
## Against the course
- None found. It supports putting identity, gateway and logging in the platform, not in each agent.
## Usable material
- Diagnosis: a developer's agent leaks an API key into the trace store; first wrong step: no input redaction before the model, memory and trace tables.
- Diagnosis: two teams ship agents with different logging and nobody can say what the fleet costs; first wrong step: no shared platform defaults.
- Non-code: a campaign agent registry listing owner, purpose, data classes and reviewer per agent.
