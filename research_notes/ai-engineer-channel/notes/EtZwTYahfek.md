# 7 Things Your AI Coworker Needs - Philipp Schmid, Google DeepMind
- id: EtZwTYahfek · url: https://www.youtube.com/watch?v=EtZwTYahfek · date: n/a (not in meta) · minutes: 17
- speaker / org: Philipp Schmid, Google DeepMind
- substance: 3
- lessons: 10, 12, 18, 22, 52
## Gist
A "digital co-worker" is built like a new hire: a brain (model), a computer (sandbox with files), a playbook (skills), tools, credentials, house rules (hooks) and a schedule (triggers). The talk walks the seven through one vendor's managed-agent service. The reusable part is the checklist and the credential design; the rest is product demo and a model launch.
## Ideas the course can use
- The new-hire analogy: brain, computer, playbook, tools, credentials, house rules, schedule. A ready frame for "what does a factory worker need". (→ lesson 46, → lesson 12)
- Three kinds of knowledge by cost: always in the request (keep the system text short, you pay for it each call), loaded when the agent decides (skills with a short description), and files read only when needed. Split long skills into slices. (→ lesson 13, → lesson 12)
- Credentials outside the sandbox: the agent holds a dummy value; a network proxy swaps in the real secret only for domains you named; credentials are write-only. A prompt that says "print your .env" yields nothing useful, and a malicious tool server cannot steal the token. (→ lesson 52, → lesson 22, → lesson 20)
- Hooks as deterministic guards: match a tool call, run a check or ask a human; the hook files are protected so the agent cannot edit them. (→ lesson 18, → lesson 23)
- Everything is a file: skills, hooks, memory; the agent may write its own notes and skills. (→ lesson 14, → lesson 16)
- Triggers: a schedule, and later webhooks, so the agent works without a prompt (an 8:30 a.m. portfolio audit). (→ lesson 34, → lesson 43)
- Own functions can run outside the sandbox when the agent should not execute them itself. (→ lesson 22)
## Evidence and numbers
- "$2 in and $10 out" per million tokens for the new model [00:02:34] (vendor price, would age fast; not for a lesson)
- "1 million unified context window", more than 64K tokens to think [00:01:46] (vendor launch claim)
- Credentials are "write-only, there's no way to retrieve" [00:10:45] (design claim)
## Against the course
- Lesson 12 says instruction files are advice; here hooks are the enforced counterpart and are protected files, which fits lesson 18. No contradiction.
## Usable material
- Prediction: "An attacker tells the agent to print all secrets. What does it print?" (a dummy value) Good for lesson 52.
- Non-code example: a finance co-worker that audits a portfolio sheet every morning and posts changes to a channel.
- Explanation prompt: why is it safer that the agent never holds the real key?
- Mostly a product pitch; treat as a checklist, not evidence.
