# Agent Spending Without Controls - Rodrigo Coelho & Pranav Maheshwari, Edge & Node
- id: ZyGMqdIpPoE · url: https://www.youtube.com/watch?v=ZyGMqdIpPoE · date: unknown (not in local data) · minutes: 21
- speaker / org: Rodrigo Coelho (CEO) and Pranav Maheshwari, Edge & Node (product "ampersend")
- substance: 2
- lessons: 52, 49
## Gist
A pitch for agent payments: agents will buy paid tool access and goods, so spending needs controls that the payment rails built for people do not give. A live demo shows an agent buying a roughly ten-dollar gift and paying per call for a lookup, then a screening rule blocking a flagged wallet. Little general design content.
## Ideas the course can use
- Payment rules were built for a person in the loop; agents transact at machine speed, all day, so the check must be automatic and in the path of the payment. (→ lesson 49)
- A named human must still sign off (a legal or policy officer) and must be "100% confident" the agent cannot overspend or break policy; this is what blocks enterprise adoption. (→ lesson 49, 53)
- Counterparty screening as a station: with screening off, both a good and a flagged buyer pass; with it on, the flagged one is denied with a reason. Shows a control that works only when switched on in the path. (→ lesson 44, 49)
- Spending cap stated in the request ("keep the gift under $10") but the order cost $11 on the receipt, per the demo: a stated limit in the prompt is advice, not enforcement. (→ lesson 18, 12)
- Paid tool access: agent with a paid-tool skill answered a lookup that the same agent without it could not. A budget line becomes a tool-choice question. (→ lesson 41, 47)
## Evidence and numbers
- "1.8 trillion queries" served by the company's data protocol [00:00:01] (company boast; not for the course)
- Demo: gift "total $9" ... "took $11 for that order" [00:13:42] (live demo, auto-captions; unclear, do not cite)
## Against the course
- None found. Mostly outside the course; one demo hints that a limit in the prompt was not kept (consistent with lesson 18).
## Usable material
- Diagnosis candidate: agent told to spend under 10, order total is 11; first fault: the limit lived only in the prompt, no cap at the payment step.
- Non-code example: procurement and purchasing line (finance), with a screening station.
- Prediction: turn screening off; what happens to a sanctioned buyer? Turn it on?
