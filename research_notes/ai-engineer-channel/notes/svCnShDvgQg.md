# Two Roads to Durable Agents: Replay vs. Snapshot — Eric Allam, CEO, Trigger.dev
- id: svCnShDvgQg · url: https://www.youtube.com/watch?v=svCnShDvgQg · date: unknown · minutes: 17
- speaker / org: Eric Allam, co-founder, Trigger.dev (workflow and agent hosting)
- substance: 4
- lessons: 45
## Gist
He traces backend design from stateless request handlers to workflow engines that log each step and replay, then argues that replay fits agents badly. An agent is a session, not a transaction. His answer: split an agent's state into the context (an append-only log kept in any durable store) and the machine (kept by snapshot and restore, so it can sleep when nothing happens).
## Ideas the course can use
- Why durable execution exists: a multi-step job (charge a card, send a receipt) cannot be re-run from the top after one step fails, or the card is charged twice. Wrap each side effect in a step whose result is saved, and a re-run skips finished steps. This gives an audit trail and lets a job wait for a person and then resume. (→ 45)
- Replay problems with agents: every model call and tool call is an entry; the log grows without limit; code outside steps must be deterministic; changing code versions while a log exists is hard. (→ 45)
- "An agent isn't like a transaction, it's like a session" [00:06:15]: it lasts as long as the user wants. (→ 45)
- Two halves of agent state: the context (system, user, tool calls and results, answers) which is an append-only log, and the execution layer (cloned repo, installed packages, data in memory, a running dev server) which cannot be made durable by a log. (→ 45, → 12)
- Saving the context log means you can upgrade the harness and keep the same context, or recover from a machine crash. (→ 45)
- Snapshot and restore the machine when the agent waits (user at lunch, a model outage with a 15-minute retry): no machine running, but nothing lost; "effectively cheap compared to running the machine live". (→ 45, → 47)
- Recovery depends on what failed: model down means sleep and retry later; machine broken means rebuild from the context log. (→ 45)
- Task length that agents can do doubles "every four to seven months", now "a few hours" [00:06:15], so durability matters more over time. (→ 45)
## Evidence and numbers
- "doubling every 4 to 7 months" for the length of meaningful agent work; "right now about a few hours" [00:06:15] (he cites a measure, no named source; fact candidate only with a real source).
- Snapshot "slightly under a second", restore "a couple hundred milliseconds"; a 512 MB snapshot compressed to "like 14 megabytes"; "millions of snapshot restores" since 2024 [00:13:51] (vendor claims).
## Against the course
- none found. If a lesson teaches "log every step and replay" as the standard, this talk is a counterweight for long agent sessions.
## Usable material
- Non-code analogue of the replay trap: processing an order where the second try would charge the customer again; good as prediction ("what happens on retry without saved steps?").
- Failure (generic): replay log grows until it hits a limit and "falls over".
- Historical aside: mainframe jobs from 1966 had checkpoint and restore because they could not afford to rerun hours of work [00:10:45].
