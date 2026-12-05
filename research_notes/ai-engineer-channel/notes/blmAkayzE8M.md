# How to Secure Agents using OAuth - Jared Hanson (Keycard, Passport.js)
- id: blmAkayzE8M · url: https://www.youtube.com/watch?v=blmAkayzE8M · date: unknown (not in local data; the talk says the tool protocol is "seven months old", so mid-2025) · minutes: 19
- speaker / org: Jared Hanson, co-founder, Keycard
- substance: 3
- lessons: 52, 21, 19
## Gist
Agents with long-lived, broad API keys pasted into config files are the problem; the known fix is dynamic access through delegated authorization with a separate authorization server. The talk explains the model and the state of the tool-protocol's early authorization, then lists what is still missing: agent identity, transactional approval, chain of custody and asynchronous approval.
## Ideas the course can use
- The "impossible choice": give agents broad access and accept the risk, or limit them and lose value. Dynamic, narrow, short-lived access removes the trade-off. (→ lesson 52)
- Three roles: client (the agent), resource server (the system), authorization server in the middle that issues tokens. The system only verifies tokens; it does not handle login, consent or step-up. (→ lesson 52, 10)
- A connection that needs the user to consent once is "delegation"; two agents talking on their own behalf is a different flow (no user). Say which one you have. (→ lesson 52, 39)
- Rights as read versus write are too coarse for agents; future grants should be per transaction, with an amount or budget. (→ lesson 21, 49)
- Chain of custody: the first hop (agent to tool server) is covered; what the tool server does next (call another API, cross a domain) is unspecified, so exchange tokens at each hop. (→ lesson 52, 53)
- Anonymous registration makes all agents anonymous; trust needs an identity you can verify (a URL plus signed assertions). (→ lesson 52)
- Asynchronous approval: users walk away and agents work in the background, so the agent needs a way to reach the person (push, SMS), not only a browser. (→ lesson 36, 19)
- Early drafts of a protocol got the roles wrong (server did both jobs); spec drafts are not safe defaults. (→ lesson 10)
## Evidence and numbers
- Dynamic registration spec "around for about 10 years and in practice has seen like no meaningful adoption" [00:12:10] (speaker claim, fact candidate with source)
- Authorization spec draft criticized within "5 days" by a viral blog post [00:07:34] (history anecdote)
## Against the course
- None found. Everything here is dated to 2025; protocol facts need review dates.
## Usable material
- Explanation prompt: why does a key pasted into a config file defeat attribution and narrowing?
- Prediction: 100 agents each with a long-lived broad key; one leaks; what can the thief do versus with per-call tokens?
- Non-code example: calendar-scheduling connector asking consent once.
