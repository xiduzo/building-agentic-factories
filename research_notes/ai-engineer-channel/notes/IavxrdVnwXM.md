# An AI Agent Got Its User Banned From Resy — Keycard, JPMorgan Chase & AAuth
- id: IavxrdVnwXM · url: https://www.youtube.com/watch?v=IavxrdVnwXM · date: unknown (meta.json has no date; held at an AI Engineer event in New York) · minutes: 43
- speaker / org: panel. Host: a member of technical staff at Keycard (named in the transcript as "Ali How"); Ian (CEO, Keycard); a global chief security architect at JPMorgan Chase; Dick Hardt (co-creator of OAuth, behind the AAuth proposal); David (financial-services speaker, named "David" in the panel)
- substance: 4 (many usable ideas on authorization per action, mission or intent as context, budgets, and who is liable; panel talk, loose in places)
- lessons: 20, 52 (also 18, 19, 17)
## Gist
Agents need permission decided at the moment of each action, not a broad standing key. Existing access systems are coarse (one "API" scope) and were made for people and fixed software. The panel argues for adding intent (a "mission" the person gives the agent) to each decision, a separate supervising component that holds policy, budgets instead of bare rate limits, a log the agent cannot touch, and a clear line of human liability.
## Ideas the course can use
- Authorize each action, not the agent: standing access will eventually be misused; a tool call is checked at run time. (→ lesson 20)
- Coarse tools are the problem: a tool that can "fetch a page" but not "this one database" gives no handle for small permissions. (→ lesson 20)
- Intent as context: "shop for me" and "debug production" are two sessions with different rights and different moments to call a person. A bank-style comparison: banks moved from authorising people to authorising the transaction; the memo on a cheque states intent while the cheque still has hard limits. (→ lesson 20, 19)
- Mission: the person gives the agent a job; one mission id follows every decision for audit. The agent may negotiate details first. Compare with lesson 19's approve-the-job idea. (→ lesson 19, 49)
- Two layers of intent intersect: the business reason for owning the agent and the reason for this session. The allowed set is their overlap. (→ lesson 20)
- Supervisor separate from worker: a supervising agent enforces policy and cannot do the work; the worker cannot grant itself rights. Plug-and-play supervision, so the agent's vendor does not decide its own limits. (→ lesson 17, 18)
- Deterministic policy for what must never happen or always needs a person; judgment layer for the vague cases such as "forward the CEO's email outside". (→ lesson 18, 20)
- Budgets, not just rate limits: a token with time and a spend allowance, with feedback to the agent about what is left, so it can behave like a person with a scarce resource. Origin: an eager agent made about 200 calls an hour to a booking site and got its user's account banned. (→ lesson 20, 49)
- Human in the loop is "somewhat of an anti-pattern" when overused (fatigue); bring people in at the right moment. (→ lesson 19)
- Brain and hands: credentials and egress control live outside the sandbox; an outside proxy applies authorization. Remove tools dynamically (while handling an email, disable outbound tools). (→ lesson 18, 20)
- Audit log kept outside the agent's control; intent makes after-the-fact diagnosis ("forensics") faster. (→ lesson 52, 19)
- Liability stays with the person or organisation that employs the agent. (→ lesson 52)
- Three factory levels in a reference architecture: human-driven, workflow-driven, agent-driven. (→ lesson 17)
## Evidence and numbers
- Booking agent "made 200 API calls an hour" and got the user's account banned [00:25:13] (fact candidate; one incident, speaker's retelling)
- Old access protocols had a single broad scope for a long time (a CRM was named) [00:01:44] (claim by a panelist)
- A model-hub incident through an unpatched proxy flaw and no monitoring is mentioned [00:37:44] (unverified retelling)
- No measured results.
## Against the course
- Lesson 19 on approval gates: the panel calls heavy human approval a scaling problem and prefers a supervising agent plus deterministic rules. Agrees with the talk by Chetty on agreement-based approval, nuances any lesson that centres approvals.
## Usable material
- DIAGNOSIS: an agent retries a booking until it wins and the site bans the user. First wrong place: the agent held no budget and got no signal that its calls were costly.
- DIAGNOSIS: the agent pays twice because each call was allowed but no one checked the mission.
- PREDICTION: swap a rate limit for a budget; what does the agent do when it runs out?
- LEVER: breadth of standing access versus checks per action.
- Non-code: payments, bookings, purchasing.
