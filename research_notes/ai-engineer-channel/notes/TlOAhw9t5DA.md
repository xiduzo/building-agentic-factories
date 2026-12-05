# Merge Is the Bottleneck - Prasanna Sankar, Vorflux
- id: TlOAhw9t5DA · url: https://www.youtube.com/watch?v=TlOAhw9t5DA · date: unknown · minutes: 20
- speaker / org: Prasanna Sankar, founder, Vorflux (an AI coworker product)
- substance: 3
- lessons: 40, 48
## Gist
He walks through a ladder of bottlenecks he met while building long-running cloud agents: machine setup, planning, orchestration, testing, review, merge, and finally project management and starting the work at all. Each time one step is solved, the next one becomes the limit. The title claim (merge) is only one rung; his main point is that you profile where humans spend time and throw tokens there.
## Ideas the course can use
- A ladder of bottlenecks: when you fix one stage, the limit moves to the next stage. Profile where people spend time, then spend tokens there. (→ 48, → 40)
- Spend more compute on planning, because human time went into iterating on plans: parallel explorer agents draft designs, then one summary. (→ 40)
- Run in the cloud only after the environment is faithful: agents "run blind" if the other services of the app are missing; setup agents build the whole environment first. (→ 45, → 46)
- Proof for the human: a video of the feature working, or a staging link to click around, so no one pulls code to a local machine. (→ 42)
- Review by a second model of a different family, as sub-agents, built into the harness. (→ 41)
- A merge queue that keeps rebasing and lands the change itself when many agents open PRs at once. (→ 48, → 44)
- When agents run 20-30 tasks at once instead of 3-5, the limit becomes the human's own working memory: "once it exceeds 10 tasks in parallel, it gets really hard". (→ 48)
- Two kinds of work: zero-to-one (taste, judgment, human) and "end-to-end plus one" where the intent already exists in alerts, call transcripts and code. (→ 5)
- Trust a bot like a new hire: important tasks first, many check-ins early, more scope as work holds up, a budget, visible activity. (→ 53)
## Evidence and numbers
- "desktop coding enabled maybe three to five things in parallel, long running cloud agents ... 20, 30" [00:08:12] (self-report; fact candidate for parallelism limits, weak).
- "Once it exceeds 10 tasks in parallel it gets really hard" [00:08:12] (anecdote).
## Against the course
- Lesson 48 (human review as the limit?): he says the bottleneck moves from writing code to project management, and merge is just one step. Fits, but he also wants to remove the human from starting tasks (autonomous bots), which pushes against any lesson that says a person starts and owns the work.
## Usable material
- Failure story, named: automation that "solves all Sentry alerts" produced a flood of PRs nobody could merge, constant pings, silenced alerts instead of fixing the root cause, and a token bill that burst [00:12:56]. Good diagnosis: the first wrong step is giving a fire hose of events to an agent with no budget or owner.
- Non-code worked example: a customer call ends, the bot reads the transcript, finds the to-do, asks permission, tags the engineer, gets the fix merged, drafts the follow-up to the customer [00:14:32]. A full loop with two human approvals.
- Prediction idea: "Agents now open 30 PRs a day. What fails first?" (review, then merge, then the person's memory).
