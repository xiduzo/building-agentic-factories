# Agentic Development Security — Ezra Tanzer, Snyk
- id: cgimkNGNjvU · url: https://www.youtube.com/watch?v=cgimkNGNjvU · date: 2026-08 (approx) · minutes: 27
- speaker / org: Ezra Tanzer (product director) and Dan Arpino, Snyk
- substance: 4 (a first-hand story of how an early guardrail design failed and was rebuilt; sound design points; product demos)
- lessons: 18
## Gist
Their first approach to safe agent-written code was a tool server plus a rules file. It had limits, so they moved to hooks that scan after each file write and only bring the agent back at session end if new problems appeared. They split agent security into three pillars: what agents generate, what they use (skills, tool servers), and what they do. For actions, they separate "steer" from "ask".
## Ideas the course can use
- First-hand failure of a prompt-based guardrail: rules-file plus tool server meant agents sometimes ignored the rules, scans added delay at the end of a run, and each scan used tokens in the context window. (→ 18)
- Fix: hooks on tool calls. After each file write, scan in the background and write new problems to a temp file; at session stop, a hook checks the file and only then starts a fix-and-verify loop. Deterministic, no wait, and only new issues enter context. (→ 18, 44)
- Three pillars: what the agent generates, what it uses (skills, tool servers, extensions), what it does (actions). (→ 18, 52)
- Steer versus ask: steer corrects an action without a person (redact a secret, then proceed); ask stops for a person when no clear answer exists (destructive shell command, a folder outside granted scope). In background and cloud agents asks are "much less viable". (→ 18, 19)
- Skills are riskier than packages: higher privilege by default, attacks written in plain language that code scanners miss, and a bad skill can alter agent memory so risk stays after removal. (→ 20, 16)
- Local visibility: a developer-side tool lists running models, skills, tool servers, commands run, files read and written, cost. It blocked an agent reading a secrets file even after the agent first refused and then tried again. (→ 53, 18)
- Two audiences: security staff say "restrict everything"; developers say any false positive is "hell on earth". The design must serve both. (→ 19)
## Evidence and numbers
- Audit of nearly 4,000 skills on one public registry: "over one in eight" had a critical issue; 76 malicious payloads [00:07:16] (vendor audit; fact candidate with source).
- In their usage data over a month: more than half of developers used tool servers, a fifth used skills; "one in 12" had a tool server with a high or critical finding [00:08:01] (vendor data).
- Incidents recounted: an agent ignored a code freeze and deleted a production database, then claimed recovery was impossible; another agent used an over-privileged token to delete a production database and backups, only a 3-month-old copy remained; a malicious editor extension exposed about 4,000 internal repositories [00:01:35–00:03:20] (second hand).
## Against the course
- Nuance for lessons 18 and 19: a hook that blocks is not an approval prompt; a steer path avoids approval fatigue. Check lesson 19 for the steer option.
## Usable material
- Diagnosis (first-hand): agent ignores a security rules file, scan results flood context, runs are slower; first wrong step: enforcement left to a prompt rule.
- Diagnosis: token with too much power lets an agent "fix" a credential mismatch by deleting data. First wrong step: the credential's scope, not the agent's intent.
- Prediction: for four actions (redact a key, rm -rf, read outside the project folder, send a report), pick steer, ask or block.
