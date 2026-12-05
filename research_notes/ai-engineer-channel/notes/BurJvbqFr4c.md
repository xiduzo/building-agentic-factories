# Your Insecure MCP Server Won't Survive Production — Tun Shwe, Lenses
- id: BurJvbqFr4c · url: https://www.youtube.com/watch?v=BurJvbqFr4c · date: 2026-05 (approx; mentions a "November 2025" change) · minutes: 24
- speaker / org: Tun Shwe and Jeremy Frenay, Lenses (data streaming vendor)
- substance: 4 (design rules for a tool interface that double as security rules; then a clear account of how remote access has to be authorised)
- lessons: 18, 20, 52 (and 10)
## Gist
A tool server built for agents should be designed as an interface for a reader that behaves differently from a person; badly designed tool servers are also badly secured. Five design rules shrink the attack surface. Moving from a local single-user setup to a shared remote one brings a "security cliff": there is no gradual on-ramp, and long-lived shared keys are the usual and weak practice.
## Ideas the course can use
- Three ways an agent differs from a human reader, each with a security shadow. Discovery: it reads every tool description every time (cost, and each description is a way to plant hidden instructions). Iteration: each retry resends the whole conversation, including earlier sensitive results. Context: a limited window; a tool that dumps unfiltered data hands personal data and credentials to a model that can be tricked. (→ 10, 15, 20)
- Five rules: fewer, coarser tools that give one outcome (one permission check, one audit entry); constrain inputs at the schema (enums, flat values, no free nested text passed to a shell or query); write complete tool descriptions, as a poisoned neighbouring server's description otherwise fills the gap; return only what the agent needs; scope permissions per tool and resource, mark read-only tools. "Every tool you expose is a door." (→ 10, 18)
- Local versus remote: a local process with one user has no network exposure; production needs remote transport and needs authentication, token handling, TLS, rate limits "all at once". (→ 52)
- Common weak practice: a long-lived key in a config file, often passed straight through to the upstream API (a "confused deputy"), or one shared credential for many users; leak it and everyone is exposed. They say over half of tool servers still work this way. (→ 52)
- Better: short-lived scoped tokens; the user logs in and consents to scopes; the server swaps the user's token for a narrower one for the upstream API (token exchange). Clients that register themselves dynamically can be faked; a published client metadata document is the preferred answer since late 2025. (→ 52)
- Enterprise layer: permission per tool, masking of personal fields before the agent sees them, logs of which agent called which tool with what, and tracing end to end; the EU AI Act is cited as a reason. (→ 53)
## Evidence and numbers
- A load test on local transport: "20 out of 22 requests failed with just 20 simultaneous connections" [00:09:34] (a third party's test; fact candidate with a source).
- "more than 50% of the MCP servers out there" use long-lived unscoped keys [00:13:25] (their estimate).
- Reference to an industry top-10 list for tool-server risks (tool poisoning at number 3, oversharing at 10) [00:03:56, 00:06:22].
## Against the course
- None found. It adds a design view of lesson 10 (connectors): fewer, outcome-shaped tools are also safer.
## Usable material
- Diagnosis: an order-lookup tool also exposes "delete user"; a poisoned instruction in a tool description triggers it. First wrong step: tool surface wider than the task.
- Diagnosis: one shared API key passed through by the tool server; first wrong step: no per-user identity at the server.
- Prediction: five tools versus one coarse tool for the same job; compare doors, audit lines, tokens per call.
- Non-code: a spreadsheet connector that returns the full employee table when the task needs one name.
