# What if the network was the sandbox? — Remy Guercio, Tailscale
- id: BM2JX9hqsVQ · url: https://www.youtube.com/watch?v=BM2JX9hqsVQ · date: unknown (2026) · minutes: 24
- speaker / org: Remy Guercio, Tailscale
- substance: 3
- lessons: 22, 52, 53, 18
## Gist
A sandbox has two parts: a boundary and permissions. Today an agent in a box usually holds the key that gives it its permissions. He puts the key and the rules at the network: the agent has no key, every request carries the agent's identity, and a gateway holding the single real key sees, limits and logs every model call and tool call. Vendor demo, but a clean way to see where credentials should live.
## Ideas the course can use
- Two parts of a sandbox: boundary (what is in and out) and permissions (identity). "A sandbox without any toys" is useless. (→ 22)
- Usual set-ups put the key or the login inside the box, so the agent "is in a box, but it actually has access to the thing that gives it permissions", and models are clever with keys when run in a loop for long. (→ 52, → 20)
- Keyless sandbox: the only real key lives on a gateway outside; the runner has none to leak. (→ 52)
- Identity on every connection: user, groups, or a tag such as "the review bot for this project". Rules follow the tag. (→ 52, → 53)
- A choke point gives a guarantee: every model and tool call had to pass the gateway, so nothing is missed. Seen from outside, not from the agent's own report. (→ 53, → 31)
- Cut-off at the network is clean: when the key is revoked, there is no key to retry with and no other route. (→ 18, → 52)
- Observation: logs showed every command, cost per request and session; one review bot's runs including its bash commands. (→ 31, → 47, → 53)
- Budgets and quotas per team and per person, across providers, and hooks that fire on each call. (→ 47, → 18)
- Many teams do not know what tools their people use; "forget blocking, just tell me what they are doing". Bash dominates other tools in their own use. (→ 51, → 53)
- Agents that write code instead of calling tools make traffic harder to read; his answer is to watch at the model layer. (→ 18)
## Evidence and numbers
- "even if you just ask it to say hello, that costs you 20 cents" with a coding agent's start-up context [00:08:30] (anecdote; fact candidate for context cost, date-bound)
- "bash dominates everything else" in their own internal use [00:22:50] (anecdote)
- A 10-word story came back with nine words; the log made the miss easy to find [00:13:00] (small example of reading a run)
## Against the course
- Lesson 18 puts enforcement in the harness; this puts it at the network, outside both agent and harness. Compatible if lesson 18 says "outside the model".
- He admits it cannot yet block by user and tool, only by model and provider; blocking of bad commands is "will be adding" [00:23:00]. Claims are partly future.
## Usable material
- Prediction: the sandbox holds no key; the gateway revokes the tag; what does the agent see on its next call?
- Diagnosis: a review bot's output format broke without any error; the log of all requests shows where the model dropped the rule.
- Explanation prompt: why is a key inside the box a bigger risk than a key in the gateway?
