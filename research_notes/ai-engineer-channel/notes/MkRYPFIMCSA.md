# Security Firewall for Agents — Ryan Dahl, Deno
- id: MkRYPFIMCSA · url: https://www.youtube.com/watch?v=MkRYPFIMCSA · date: 2026-09 (approx) · minutes: 19
- speaker / org: Ryan Dahl, CEO, Deno (hosting company; creator of Node.js)
- substance: 4
- lessons: 22, 18, 52, 19
## Gist
Deno gives incident-response agents read and write access to production systems and the agents close real incidents. Because the agents are wired to a support system, they can be prompt injected, so the agent is treated as untrusted software and the guard sits outside it, on the network path. Their open-source proxy reads every byte, including non-web protocols such as database traffic, applies rules kept in git, injects credentials and can route to a judge or a person.
## Ideas the course can use
- Treat the agent as untrusted software; "you can't put the guard inside the agent". Alignment is good, but not a security control. (→ 18)
- Every action, good or bad, leaves the agent as bytes on a network; so guard the egress. The agent can spawn a subprocess (a database client) that no tool wrapper sees. A tool-level guard breaks "as soon as the agent spawns" one. (→ 22, → 18)
- Credential injection: the agent holds a placeholder; the proxy adds the real secret on the way out, so the agent never sees it. "An important part of the problem but not a complete solution." (→ 52)
- Rules as a config file in version control (about 1,000 lines), each change reviewed; the rules have fixture tests that prove "this request is always blocked". (→ 18, → 26)
- A rule can reject, ask a person in chat, run a model judge, or chain them (judge first, then person). (→ 19, → 49)
- Composition of access: read-only credentials per system are good practice, but combined systems create holes (reach a database via a cluster endpoint). (→ 20, → 21, → 52)
- Landscape of guard layers: model gateways with filters; HTTP proxies with method and path rules; model-as-judge on requests; credential proxies; OS-level process sandboxes. Each covers one layer. (→ 22)
- Agents run in their own VMs so file access is "not a concern"; the network is. (→ 22)
## Evidence and numbers
- "Opus is remarkably well aligned... you can try very hard to get it to delete the users table and it will refuse over and over. But this is not sufficient" [00:02:25]
- "agents are actually able to solve quite a lot of incidents where we previously would have a human in the loop" [00:01:36] (own claim, no number)
- "we're always going to have to have backstop security mechanisms" even as models get smarter [00:17:58]
## Against the course
- Lesson 22 centres on files and network; here files are dismissed (VM) and the network layer, including non-HTTP protocols, is the whole game. Strengthens the "network" half.
- A claim against the common stance that least-privilege credentials are enough: composition and subprocesses break it.
## Usable material
- Prediction: "Agent has read-only database credentials via a tool. It spawns the database client itself. What does the tool guard see?"
- DIAGNOSIS (hypothetical he states): support ticket text carries an injection; the agent decides that "solving the incident" means deleting the users table. First wrong part: the untrusted ticket entering the agent with write access, not the model's refusal.
- Non-code: finance agent with a bank API; the same byte-level rule "no payment above a limit without a person".
