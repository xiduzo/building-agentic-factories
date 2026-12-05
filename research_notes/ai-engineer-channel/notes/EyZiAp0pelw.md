# Letting AI Interface with your App with MCP — Kent C Dodds
- id: EyZiAp0pelw · url: https://www.youtube.com/watch?v=EyZiAp0pelw · date: unknown (2025) · minutes: 20
- speaker / org: Kent C. Dodds, EpicAI.pro (teacher)
- substance: 2
- lessons: 10
## Gist
A vision talk. People lack a "Jarvis" assistant because every integration is hand-built by the assistant vendor. A standard protocol lets any service publish its own connector, so one assistant can reach anything, even a city website you use once. He shows a journaling server with login, a location server and a weather server used from one chat.
## Ideas the course can use
- Three phases: a chat (user pastes context in and out by hand), a host app that wires a few integrations (limited by vendor developer time), a standard protocol (service owners build their own connector). Good story for why connectors exist. (→ lesson 10)
- The host application, not the model, made chat products useful: it manages context and the list of services. (→ lesson 10, 11)
- Service owner controls what is unique (tools, data); the client/server link is standard. (→ lesson 10)
- The model can reformat a server reply for the user (e.g. JSON to readable text, or translate it). (→ lesson 10)
- Approval prompt on every tool call: "Tony has a lot of trust built up... we don't quite have that trust yet." Trust is earned by reliability. (→ lesson 52 / approvals)
## Evidence and numbers
- "The answer is integrations. It's just really really hard to build all the integrations" [00:04:30] (claim, no data)
- Server login uses OAuth 2.1 [00:15:00]
## Against the course
- none found. Optimistic about users leaving the browser; no failure cases.
## Usable material
- Non-code: booking a park pavilion on a city site through your assistant; one-off tasks not worth wiring by hand.
- Recall prompt: why does a standard link between assistant and service beat vendor-built integrations?
