# The Agents Were Fine. Everything Around Them Broke.
- id: ktbAVYsAxpk · url: https://www.youtube.com/watch?v=ktbAVYsAxpk · date: unknown · minutes: 13
- speaker / org: Joey Wang, Harvey (cloud agent platform "Spectre")
- substance: 5 (real production failures with numbers, each with a fix)
- lessons: 45, 56
## Gist
After about 10,000 agent-written PRs, what broke was not the agents but the platform around them. Wang tells three stories: let any agent be the driver and own what happens after the code; make every action callable by an agent; and what broke under load. Each breakage came from volume or a loop with no limit.
## Ideas the course can use
- Own the layer after the code: secrets, real stack, one review queue, one set of rules, capacity. Engineers pick the agent; the platform owns the rest. (→ 44, 55)
- "If you only build one of those stages, build a follow-up loop": CI failure feeds the agent, which pushes another fix [00:03:51]. (→ 44)
- "If a person can click it, an agent can call it" [00:05:38]: every action gets a command-line entry, so agents, CI and people use the same path. (→ 43)
- Alert storm: one bug raised an alert per workspace, each alert started a task, so 900 tasks chased one bug. Fix: a repeat alert joins the open investigation [00:08:03]. (→ NEW: fan-out storms, 45)
- One engineer sent about 950 tasks in 3 hours and filled the cluster; others queued behind. Fix: a fair launch queue, people at a keyboard first [00:09:05]. (→ NEW: fair queue and caps, 43)
- Automations that wake on schedule: "If one fails five times in a row, it switch itself off" and can carry a budget or an expiry [00:11:24]. (→ 49)
- Merge queue under load: PRs up about 60% in a month, merges slowed from 15 to 30 minutes to over an hour, and the queue had to be switched off [00:10:19]. (→ 40)
## Evidence and numbers
- "more than one agent has started on our platform every single minute" [00:00:03].
- "Four out of five agent PRs merged into our backend ... had been through [the follow-up loop]" [00:04:29].
- Normal day about 50 tasks; that day about 900 in four hours [00:08:03].
- Burst of 300 tasks in a load test: wait fell from about 2 seconds to 70 ms after the fair queue [~00:09:40].
- "Today only one merge in 20 carries that kind of proof" [00:11:58].
- Slowest task step was checking out repositories, over a minute [00:07:24].
## Against the course
- None found; he adds failure modes about capacity, which the course may not cover. Note: speech-to-text is garbled in places, so check numbers before use.
## Usable material
- DIAGNOSIS (strong): figure of alert channel, tagging rule, task starter, cluster. Fault: a rule that starts one task per alert with no join or cap. Clues: 50 to 900 tasks, no room left.
- Lever: cap on tasks started per source; goal: keep one person's burst from starving others.
- Non-code: a support team where each duplicate ticket spawns a research agent.
