# Skills are the New SDKs — Elvin Aghammadzada, DataRobot
- id: LC3-P7v3yoI · url: https://www.youtube.com/watch?v=LC3-P7v3yoI · date: unknown (2026) · minutes: 27
- speaker / org: Elvin Aghammadzada, DataRobot (a second speaker, Carson, answers in the middle)
- substance: 4
- lessons: 13, 10 (also 11, 15, 20, 52)
## Gist
Long contexts degrade, and connectors load big tool lists up front. Skills load know-how on demand in three layers (short header, body, scripts), so a general agent plus skills replaces a custom agent per domain. Skills and connectors solve different problems: skills teach how to think; connectors give authentication, access and heavy compute. Risks: model-written skills, no isolation, unvetted marketplaces.
## Ideas the course can use
- Three layers an app has: what the user sees, what the model sees (prompt, tool descriptions), what the data sees (schemas). Bugs hide in the last two. (→ lesson 11)
- Context is a budget: every irrelevant file, search or error "drags attention". Past about 40% used the model enters a "dumb zone"; loading many connectors can start a chat already in it. (→ lesson 11, 16)
- Connector tool lists are heavy (15 servers, over 100,000 tokens of definitions before the first word); skills cut that "at least 10 times" by showing only a header. (→ lesson 10, 13, 15)
- Skill has two readers: the runtime reads the short header (under about 100 tokens), the model reads the body (under about 5K tokens) when it chooses the skill, scripts run or serve as examples. (→ lesson 13)
- Use a skill when the hard part is reasoning in the right way; use a connector for authentication, restricted data, or compute the agent's machine lacks. A skill can even start or wrap a connector. (→ lesson 10, 13)
- "One good general agent, then skills per domain" (supply chain, manufacturing) instead of a new agent for each. (→ lesson 13, 46)
- Moat shifts from friction (hard to leave) to fluency; "teachability" becomes a buyer checklist item beside security and logs. (→ NEW: judging a platform by how fast an agent learns it; low priority)
- Model-written skills: research reported that they hurt performance (more tokens, more time); a skill is only as good as its human author. Skills are software: version, evaluate, test. (→ lesson 14)
## Evidence and numbers
- "After 25% usage of the context window... performance starts to degrade" attributed to a "context rot" paper [00:01:55] (fact candidate; check source)
- "40% is the smart zone... past 40% the dumb zone" [00:10:00] (speaker's rule; no source named)
- Docs traffic from coding agents "from 10% to 50%" in a year [00:03:20] (unsourced)
- "15 MCP servers... over 100,000 tokens per session in tool definitions" [00:13:15] (claim)
- "26 plus platforms", "hundreds of thousands of skills" [00:22:50]; "85,000" [00:18:50] (inconsistent counts; do not use)
## Against the course
- Tension with "skills are better than connectors": the closing view is complementary. Lesson 13 and 10 should say when each.
- The 25% vs 40% thresholds are rules of thumb and conflict; lesson 11 should not give a fixed percentage as fact.
## Usable material
- Failure pattern: connector sprawl fills the window before the chat starts. Diagnosis clue: long tool lists at the start of context.
- Risk figure: marketplace skills with no verification, no isolation, same machine as the agent.
- Prediction: "Add the 16th connector: what happens to the room left for the user's task?"
