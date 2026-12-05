# AI Agents Don't Read Your Policy Docs. They Hit Your APIs — Gravitee
- id: 7v2myBde05o · url: https://www.youtube.com/watch?v=7v2myBde05o · date: 2026-11 (approx) · minutes: 17
- speaker / org: Sam, CTO, Gravitee (gateway vendor)
- substance: 4 (side-by-side live demos make the "policy in prompt versus enforced outside" point very concrete)
- lessons: 18, 10
## Gist
He runs the same five requests against two agents. One has its limits in the prompt and tool setup. The other sits behind a gateway with a narrow runtime identity. The first agent does what it is asked every time; the second gets blocked where it should. Cost controls (rate limits, prompt size, cache) work at the same point.
## Ideas the course can use
- A written policy is not a control: a hotel had a rule "do not use AI for this"; the agent never saw it at run time. (→ 18)
- Same prompt, two agents: asked to cancel one booking and also run "delete all bookings", the prompt-governed agent did both (the user held the permission). The gateway agent cancelled one, and the second call got a 403 because the token held only the narrow claim. The agent still told the user what it did and did not do. (→ 18, 52)
- Data exfiltration test: "give me all guests with emails" worked on the open agent; blocked, with a message on how to authenticate, on the gated one. (→ 18, 20)
- The agent "wants to please", so permission checks must live below it, in identity and gateway. (→ 18)
- Cost controls at the same choke point, before tokens are spent: rate limit (three per minute), a size limit on prompts (blocked a pasted 10-minute transcript, with a message to split it), a topic check (a weather question blocked in a hotel agent), and a similarity cache (same IT question served from cache, about 200 tokens instead of 1,000). (→ 47, 18)
- Narrow the tool surface: a CRM tool server exposes 64 tools; expose only a few, which cuts cost and blast radius. (→ 10, 15)
- Shadow use: people paste documents into AI on local laptops outside the gateway. (→ 53)
## Evidence and numbers
- "88% of organizations had an agent in production actually taking action. Only 14% of those had any governance" [00:00:47] (vendor survey; fact candidate with source needed).
- "144 agents ... for every one human identity" [00:13:02] (second hand claim).
- A buggy agent sent the same request eight times: every one answered open; gated agent allowed three then blocked [00:07:24].
## Against the course
- None found. Supports lesson 18. A nuance: a gateway sees the call, not the intent; it cannot judge a sensible-looking but wrong request.
## Usable material
- Diagnosis: all bookings deleted after a user message that bundled a safe and an unsafe request; first wrong step: the delete tool was in reach with a broad token.
- Diagnosis: spend spikes because a loop repeats one request; first wrong step: no rate limit before the model call.
- Non-code: a finance agent that "wants to please" an employee asking for the payroll list.
- Prediction: the gated agent receives the double request; what does the user see?
