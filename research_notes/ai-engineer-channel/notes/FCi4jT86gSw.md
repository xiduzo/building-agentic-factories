# MCP Is Not Good Yet - David Cramer, Sentry
- id: FCi4jT86gSw · url: https://www.youtube.com/watch?v=FCi4jT86gSw · date: 2025 (early; client support still partial) · minutes: 17
- speaker / org: David Cramer, founder, Sentry (error monitoring)
- substance: 4
- lessons: 9, 10, 15
## Gist
He built a tool server for his company in about two days. The protocol is a plug-in architecture for agents. Its hard part is not wiring, it is design: you cannot expose an API as tools and expect results. You do not control the model or the client, you pass the cost on, and tool output and errors are all "context". His bet is to expose whole agents rather than raw tools. Times are estimates; sentence timestamps are coarse.
## Ideas the course can use
- A tool server is not your API: "You have to massage everything." Raw JSON built for programs breaks the model; return the bare essentials as markdown a human can read: "if a human can reason about it, the language model can reason about it". (→ lesson 9)
- You are the lowest common denominator: you do not control the model or the client. (→ lesson 9)
- Everything you return is context: tool descriptions, results and errors. Error text must tell the agent what to change, like a real human response. (→ lesson 9)
- Cost passes to the caller: a call that could cost a dollar costs ten when you return everything. Some clients cap tool description length. (→ lesson 10)
- Not set and forget: updated every week. (→ lesson 10)
- Own the agent, expose it: root-cause analysis is an agent behind the tool; you control the prompt, the model, and the many calls behind it. Problem: no streaming of tool results, so the caller must poll and the calling agent "gives up at some point". (→ lesson 15)
- Security: unknown tool servers are risky; "do not allow random MCP tools in your organization"; trust earned sources. (→ lesson 15)
## Evidence and numbers
- Built in "a couple of days" (fact candidate: effort; speaker is an executive)
- One test: "fix all my bugs" made "like 20 API queries ... should have been one" and "probably cost me like five bucks" [near end] (fact candidate: anecdote of an over-calling agent)
## Against the course
- "Agents are just a service architecture with a fancy new word" and "MCP is a plug-in architecture, full stop" downplay novelty; fine for lesson 9 if it avoids hype. Opposes Rastogi (vh2VGuQ3zhY): there the fix is routing, here it is design of fewer, larger answers.
## Usable material
- First-hand failure (mild): the demo agent queried every organisation he could reach, about 20 calls where one was enough, and the cost was high; also, "I don't know if the fixes were good, they're probably garbage" shows no check on output. Diagnosis step: where did the extra calls start (a vague tool description).
- Prediction: return raw JSON or short markdown; which does the model read better?
