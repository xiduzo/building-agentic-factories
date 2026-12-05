# How agents broke app-level infrastructure - Evan Boyle
- id: _-oIuRH4oGA · url: https://www.youtube.com/watch?v=_-oIuRH4oGA · date: unknown · minutes: 14
- speaker / org: Evan Boyle, founder and CEO, Gensx (an open-source workflow library and hosting)
- substance: 3
- lessons: 45, 10
## Gist
App builders start with a prompt and tool calls, then build workflows, then become data engineers because the hard part is getting the right context in. But web infrastructure assumes replies in tens of milliseconds, and agent work takes seconds to hours. He shows what breaks (timeouts, outages of model providers, rate limits, lost progress when a user refreshes) and a design that separates the API from the compute and streams status through a shared stream.
## Ideas the course can use
- The usual path: prompt and tools, then workflows (make the non-deterministic part as deterministic as possible, chain narrow prompts, control context), then data engineering (crawl inboxes, ingest code) because "the most challenging part of the problem is getting the right context into the prompts" [00:00:02]. (→ 10, → 12)
- Latency assumptions flip: a web request used to be tens of milliseconds and a few seconds got an on-call paged; for LLM apps a few seconds is the best case. (→ 45)
- Dependencies fail on you: model providers have outages, and a failover to a second provider failed because both had an outage in the same hour; rate limits bite on bursty batch loads, and the high tiers need large spend. Do not trust headline uptime. (→ 45, → 47)
- Users need status and resumability: show progress of background work, let them leave and come back and see the same history. An error after five minutes frustrates more than a form resubmission. (→ 45, → 53)
- Separate the layer that takes requests from the layer that does the work; the worker reports by heartbeat and writes status and output to a shared stream, so a monitor can restart a dead run and the page can reload. (→ 45)
- Small reusable steps that can be tested alone, each with its own retry and error boundary and trace; the workflow is a set of such steps. (→ 45, → 41)
- Deployments: if runs last an hour, you must drain workers and deploy blue-green; "easy to get started, very hard to get this right" [00:12:37]. (→ 45)
## Evidence and numbers
- "most of them time out after 5 minutes" for serverless providers [00:03:14] (his claim; dated, vendor-specific; weak).
## Against the course
- none found. His advice "start simple, you won't write an hour workflow on day one, but plan for it" is mild against designing for the end state first.
## Usable material
- First-hand failure: his team was "deterred from making workflows longer than five plus minutes" because of limits in their serverless host; migrating off took much longer than it should have and slowed their experiments [00:06:23]. Diagnosis: the hosting choice, not the model, capped what the team tried.
- Outage story: a Slack channel of dependency alerts running from 10 p.m. to 4 a.m. when two model providers failed together [00:01:41]. Prediction: "Your backup provider is a different company. Does that protect you?"
