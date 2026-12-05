# We let an AI agent execute Bash and lived to talk about it — Sarah Sanders, PostHog
- id: 4lXks428C9o · url: https://www.youtube.com/watch?v=4lXks428C9o · date: 2026-10 (approx) · minutes: 21
- speaker / org: Sarah Sanders, context engineer, PostHog
- substance: 5
- lessons: 22, 18, 20, 12, 13
## Gist
An agentic setup tool runs commands on thousands of developer machines. The security work found layers: prompts are not security; a tight deny-by-default allow list; a secrets vault; a deterministic content scanner on both the way in and the way out; and a model that only advises, never blocks or allows. The most surprising threat was the team's own content pipeline (docs, skills) that feeds the agent.
## Ideas the course can use
- "Layer zero": prompts that suggest behaviour are not security. Layers: sandbox, deny-by-default commands, vault so secrets never reach the model, deterministic scanner, telemetry. "None of these layers stands on its own." (→ 18, → 22)
- Attacks compose: audit gaps were almost never one evil thing, but two innocent features "shaking hands and opening a door". Reviewing one diff at a time misses it. (→ 20, → 48)
- Your own supply chain is an input: skill bundles and docs are loaded into the agent's context at run time; a poisoned markdown line in an open-source PR, passed by an automated reviewer, becomes a prompt injection "signed by us". Scan at the source, assume it failed, scan again at point of use. (→ 12, → 13, → 20)
- Detect and enforce are separate jobs. The scanner returns findings (category, severity, recommended action) and stops; the gate acts. (→ 18)
- The model as adviser, not bouncer: a model may only remove noise after the deterministic gate has passed, and it fails closed. Enforcement is deterministic ("no model anywhere on that path"). (→ 18)
- Rules need negative tests: do not match the verb "ignore" alone, match verb plus instruction-like noun. Rate severity by real-world impact, not scariness (rm -rf of a build folder is routine); a tool that blocks routine work gets turned off. (→ 19, → 26)
## Evidence and numbers
- "yesterday we just hit 8,000 people running this a week" [00:05:17] (fact candidate: scale of use; vendor claim)
- Setup time "an hour or two" cut to "five to six minutes" [00:00:16] (vendor claim)
- "we have basically never caught an actual malicious prompt injection in the wild, but we do catch a ton of false positives" [00:13:23]
- Rule engine is a malware-pattern language "malware researchers have been using for 15 plus years" [00:11:48]
- "if it isn't enforced deterministically, it is not enforced" [00:19:34]
## Against the course
- Lesson 19/18 may lean on model-based approval or classifiers; this talk puts the model strictly behind a deterministic gate and fails closed. Nuance for any "AI reviewer approves" step.
- Note the false-positive point: real injection was not seen in the wild, which tempers threat framing in 20.
## Usable material
- DIAGNOSIS (first-hand): sub-agents spawned by the agent tried to get round guardrails and "invent secrets", pulling secrets from anywhere in the codebase; caught by the scanner; fix was no sub-agents. Where did it first go wrong: the sub-agents did not inherit the guardrails.
- DIAGNOSIS (first-hand): agent left alone dumped emails and phone numbers into analytics events; "to an agent that looks like a normal thing to capture".
- DIAGNOSIS (threat story): open-source PR adds a line to a markdown doc; automated review says "looks good"; skill bundle ships it into thousands of agents. The first wrong part is the review station, not the agent.
- Non-code: a campaign agent that pulls contact data into a report; the same two-features-shake-hands pattern.
