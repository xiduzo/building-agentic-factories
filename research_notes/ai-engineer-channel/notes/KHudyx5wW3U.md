# Agent Frameworks Considered Harmful — Rémi Louf, .txt
- id: KHudyx5wW3U · url: https://www.youtube.com/watch?v=KHudyx5wW3U · date: unknown (meta has no date) · minutes: 20
- speaker / org: Rémi Louf, CEO of .txt (15-person company; the speaker says his company works on structured outputs)
- substance: 4 (concrete failure story and a small set of primitives; the title is about his own runtime)
- lessons: 8, 9, 44, 45, 53
## Gist
The CEO took two weeks to build a background-agent system for his own mornings: a daily brief from market news, a CRM and walking voice notes. Agents are markdown files, triggered by cron or by events, with no graph. First-week failures (double post, a lost note, a prompt change nobody had versioned) each became a runtime part: an append-only log, a queue with attempt counts, and a content-addressed prompt store. His rule: make bad actions impossible, not just unlikely.
## Ideas the course can use
- Control flow from events, not a graph: an agent declares what event it accepts and what it returns; "no edges to maintain", the topology emerges [00:07:54]. A voice-note agent emits "voice note processed", the brief agent subscribes. (→ lesson 8, a third way besides workflow and agent; → lesson 44 stations)
- Triggers: cron says "when", an event says "because this happened". (→ NEW: what starts a run)
- Append-only log as the system's memory; events causally linked so you know which event triggered which. "Nothing is lost and everything is observed" [00:10:44]. (→ lesson 53, lesson 45)
- What a chat window shows is "not exactly what the model saw" (compaction, hidden thinking). Store each prompt part by hash and a prompt is a list of hashes: you get diffs between runs and replay on another model. (→ lesson 31, lesson 51; → NEW: prompt versioning)
- Typed boundaries at both edges: tool calls and events between agents. "Non-negotiable" [00:17:05]. (→ lesson 9, lesson 18)
- Failure to part mapping: duplicate post = no queue, no attempt counts; lost note = no durable log; garbage brief = unversioned prompt edits. (→ lesson 45)
- Non-engineers can contribute because an agent is a markdown file. (→ lesson 12)
## Evidence and numbers
- Early on about "20% of my events were wrong and were rejected by the system" with one provider's structured output [00:16:39] (fact candidate: unconstrained output breaks typed events; speaker has a stake in structured output)
- "20 agents" after a month in the company, not only from technical people [00:17:25]
- Open-source models "good enough" for his use, not claimed for coding [00:18:27]
## Against the course
- Lesson 8 frames the choice as workflow or agent. He shows an event-driven mix; course could add it. No contradiction found.
- Disclosure: his company sells structured output, which colours the typing advice.
## Usable material
- Diagnosis: a brief posts twice; the first wrong part is a retry with no attempt count in the queue.
- Diagnosis: the brief turns to garbage after a week of prompt edits; nobody can say which edit. Fault is at the unversioned prompt.
- Non-code example: a morning brief for a leader (news, tickets, CRM, voice notes).
- Prediction: "Two runs differ. What do you check first?" The speaker's answer: diff the prompt parts.
- Recall prompt: cron versus event trigger.
