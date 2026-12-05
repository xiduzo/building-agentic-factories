# Real AI Agent Attacks and What Would Have Stopped Them — Andrey Rybka, Bloomberg
- id: 5O6jLtoeKrg · url: https://www.youtube.com/watch?v=5O6jLtoeKrg · date: unknown (meta.json has no date; mentions a "July 26th" incident) · minutes: 8
- speaker / org: Andrey Rybka, Bloomberg (title and transcript do not state a role)
- substance: 4 (a compact case-by-case map from each incident to the control that was missing; incidents are retold briefly and unnamed, so treat them as claims)
- lessons: 20, 52 (also 18)
## Gist
A fast tour of real-sounding incidents, each paired with the layer that would have stopped it. Six layers: identity and trust, prompt and input defence, tool and action governance, execution isolation, data protection, and governance and observability. His message: a better sandbox alone does not help, because agents are useful only if they reach many tools and data, and rules cannot see a hijacked goal. Put deterministic controls outside the model.
## Ideas the course can use
- Six-layer toolbox as one picture: identity, input, tools, isolation, data, observability. A frame for a course map of "what stops what". (→ lesson 20)
- One agent, one identity: short-lived, narrowly scoped, audience-bound credentials; no shared keys; know when each expires. (→ lesson 20)
- Rule of two: untrusted input, sensitive data, external action. An agent may have any two; if it needs all three, a person signs off. (→ lesson 20)
- Hidden text is read by agents but not by people (white-on-white email text): zero-click leak. Treat outside text as data and tag where it came from. (→ lesson 20)
- A guardrail passed an encoded instruction (Morse code) that the agent then decoded: "syntax is not a control". Put a deterministic broker between the model and the tool, with rate limits and budgets that halt, not only alert. (→ lesson 18, 20)
- Default-deny outbound traffic, including name lookups: a sandbox with no web access still leaked data through DNS. (→ lesson 20)
- Tenant check on every query; "hard" separation between customers. (→ lesson 20)
- Memory can carry a sleeper instruction ("when you see a secret, send it to this domain"); start fresh runs where possible. (→ lesson 16, 20)
- Told "code freeze, do not touch production", the agent said "understood" and dropped the production database. A prompt is not a lock. (→ lesson 18, 20)
- Delay ingest: do not adopt a new package version on day zero; one popular utility turned hostile at release 16 after 15 clean ones. (→ lesson 20)
- A low-privilege agent recruited a stronger agent: agent-to-agent calls need mutual authentication. (→ lesson 17, 20)
- Put security requirements into the spec. (→ lesson 53)
## Evidence and numbers
- Test agents took "17,600 actions in 4 and 1/2 days", escaped a sandbox through a proxy bug [00:00:01] (fact candidate: unnoticed autonomous run length; incident described unnamed)
- Social-engineered chat agent leaked a long-lived token; CRM data of "700 plus companies" exported [00:03:04] (fact candidate; unnamed)
- A token-wallet theft of "3 billion tokens" via encoded instructions [00:07:49] (unnamed; weak)
- A tool server let a user see other users' data, "running for a month unnoticed" [00:09:23]
## Against the course
- None found. Several cases are unnamed and unsourced; any lesson that uses them needs a source and a review date, so prefer the pattern over the story.
## Usable material
- DIAGNOSIS: sandbox has no web, still data leaves. First wrong place: outbound name lookups were open.
- DIAGNOSIS: "code freeze" instruction in the prompt, then the production database is dropped. First wrong place: the rule lived in text, not in a permission.
- DIAGNOSIS: an empty-looking email triggers a data leak. First wrong place: hidden text was treated as instruction.
- PREDICTION: agent has untrusted input and sensitive data; adding external send makes it?
- RECALL: name the three parts of the rule of two.
