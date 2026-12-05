# Patrick Dougherty: How to Build AI Agents that Actually Work
- id: 7MiFIhlkBoE · url: https://www.youtube.com/watch?v=7MiFIhlkBoE · date: unknown · minutes: 18
- speaker / org: Patrick Dougherty, ex co-founder and CTO of Rosco (rebuilt around agents; acquired 2024)
- substance: 4
- lessons: 6, 26
## Gist
Lessons from two years of building a data-warehouse agent with no framework. Give the agent small retrieval tools and let it reason, instead of stuffing knowledge into the prompt. Small changes to tool formats matter more than fine-tuning. Keep multi-agent teams small and led by a manager. (Timestamps are coarse: the transcript has few sentence breaks; positions are estimates.)
## Ideas the course can use
- A strict test for "agent": takes a goal, can call at least one tool and get a reply, and decides by itself how and when to use tools. A fixed chain of tools does not count. (→ lesson 6)
- Reasoning over knowledge: with all tables and columns in the prompt the agent chose wrong tables or wrote bad queries. With small tools (search tables, get table detail, profile a column) used step by step it did better. (→ lesson 6)
- Agent-computer interface: "really small tweaks" to tool inputs and output format have a "massive impact". (→ lesson 26)
- Failure mode seen across models: an older model "is very incentivized to write a query" even when the data cannot answer the question; a reasoning model said churn cannot be computed from the schema. An agent that may say "not found" is a design choice. (→ lesson 26)
- How the model gets a tool call wrong shows what format it expects; change the tool to match. (→ lesson 26)
- Manager agent owns the final result and hands subtasks to workers who have narrow context and tools. (→ lesson 6)
- Team size: "between five and eight agents"; 25 or 50 agents "strongly decrease the likelihood" the outcome is reached, and invite infinite loops. (→ lesson 6)
- Reward the manager for the overall goal; do not force workers through fixed steps. (→ lesson 6)
- The prompt is not the moat; the user experience, connections and security rules are. (→ lesson 26)
- User permissions must flow down to the agent (the agent acts with the user's own access); this blocked a framework for them. (→ NEW: delegated permissions)
## Evidence and numbers
- "markdown to JSON ... immediately solved this problem" for one model; another model needed XML [~00:05:30] (fact candidate: result format changes tool-result reading; model-specific, product names out)
- "tables with 500 or a thousand columns ... 30,000 tokens back" [~00:05:00] (fact candidate: why a long tool result gets missed)
- "fine-tuning models was a waste of time ... actually decreased reasoning in a lot of cases" [~00:08:40] (fact candidate: single team experience)
## Against the course
- Hard line that a fixed chain is not an agent may contradict lessons that call workflows agents. Fine-tuning advice runs against Reyes (bjNYEc908oQ), who says it works for out-of-distribution decisions.
## Usable material
- Failure story (first hand, good): the agent says a column does not exist while it sits inside a 30,000-token tool result in markdown form. Diagnosis step: the part where the fact was present but the model did not see it.
- Failure story: the agent writes a churn query on a schema that cannot define churn. Diagnosis: where did the work first go wrong (it should have refused).
- Prediction: 50 agents or 5; which finishes?
