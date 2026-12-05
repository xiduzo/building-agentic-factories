# Events are the Wrong Abstraction for Your AI Agents
- id: KJ9eZYTWS1Y · url: https://www.youtube.com/watch?v=KJ9eZYTWS1Y · date: unknown (meta empty) · minutes: 15
- speaker / org: Mason Egger, Temporal
- substance: 3 (one good argument, with a vendor ending)
- lessons: 45, 34
## Gist
Event-driven designs for agents (message bus, cron jobs, dead letter queue) spend most of their parts on handling events, not on the business logic. The speaker says this scatters logic, makes each service an ad hoc state machine, and is loosely coupled at runtime but tightly coupled at design time. He proposes to put durable execution at the centre instead and to write the logic as plain sequential code.
## Ideas the course can use
- Frame of reference: both models of the solar system are correct; choose the centre that fits the job. For an agent, put the logic at the centre, not the events. (→ lesson 45 intro or NEW: what sits at the centre of the design)
- Runtime coupling is not design coupling. Services survive each other's downtime, but an event format change breaks readers nobody knew about. His picture: turning local variables into global ones. (→ lesson 40)
- Failure cost of event designs: logic spread over files, hidden state machines, no transaction between message and state update, race conditions, "reset the system" as a fix. (→ NEW: diagnosis of an event-driven pipeline)
- Four traits of durable execution: state saved automatically, execution that spans machines, no time limit (sleep 30 days), no special hardware. (→ lesson 45)
## Evidence and numbers
- "there are more parts about handling the events than there was the core logic" [00:04:19] (opinion on one diagram)
- "They are loosely coupled at runtime. They are not loosely coupled at design time." [00:07:19]
- "It's still events under the hood." [00:12:47]
- "I've seen applications with hundred lines of code ... brought entire enterprises down ... because of mismanaged queues" [00:04:27] (anecdote, no names)
## Against the course
- Lesson 45 records each step in an event log. The talk says events are the wrong centre, then admits the engine uses events inside. The difference is who writes them (the engine, not the author). Worth one sentence in lesson 45 so learners do not confuse the two.
## Usable material
- Explanation prompt: "Why can a system be loose at runtime and tight at design time?"
- Non-code: a hand-off chain between teams where a changed form field breaks a reader nobody listed.
