# How VS Code Went from Monthly to Weekly Releases with AI — Harald Kirschner
- id: I2LL_wd89-A · url: https://www.youtube.com/watch?v=I2LL_wd89-A · date: unknown · minutes: 20
- speaker / org: Harald Kirschner, VS Code team (Microsoft)
- substance: 4
- lessons: 44, 53
## Gist
A small team that ships an app to over 50 million users moved from monthly to weekly releases. His claim: not "more AI use per day" but changing the whole system so shipping, quality and learning all speed up together. The talk goes through feedback loops that agents can use: a screenshot browser for every component, a launch skill that runs the app, mandatory agent review before humans look, automatic issue triage, error stacks turned into PRs, staged rollouts, and an eval suite fed by issues.
## Ideas the course can use
- "Code survival": the share of agent-written code that actually gets committed, tracked as a trust signal; one model rose from 55% to 86% as harness and models improved [00:00:12]. (→ 41, → 48)
- Faster shipping makes the next stage the problem: first review and quality, then "how do you know you're shipping the right thing". (→ 48)
- If the agent cannot use your application directly it cannot check its own work; for UI, "it says it looks perfect, then you open it and it's all misaligned" [00:07:59]. Invest in a run-and-look loop (screenshots of every component with diffs, a skill that launches the app and clicks through a scenario). (→ 44, → 42)
- A slow build compounds with many agents: a tenfold faster build mattered more when 10-20 agents wait on it. (→ 44, → 48)
- Review rule: agent review is mandatory on every PR, with a low, medium or high effort dial by repo risk; humans do not look until all agent comments are addressed. (→ 41, → 47)
- Triage by agent plus a human feedback loop: AI filters spam, enriches, translates and assigns area owners; a browser extension lets humans fix wrong duplicate calls and feeds this back. (→ 41, → 52)
- Error stacks to PRs: filter the raw telemetry (51 billion per day) to full stacks, fingerprint and bucket, file about 10 issues for area owners, open a PR with a diagnosis. Mix of fixed rules and agents. (→ 44, → 57)
- Staged rollouts and watching error logs, because rollback of an installed app is expensive: "we should have probably done it earlier" [00:14:30]. (→ 44)
- Encode expert knowledge in a skill so the one expert is not pulled in each time (accessibility). A product manager opening a PR is the "litmus test" of whether the repo is agent-ready. (→ 16, → 53)
- Own evals fed from issues; an agent bootstraps a new scenario from a template. (→ 41, → 47)
## Evidence and numbers
- Code survival 55% to 86% across model generations [00:00:12] (team-internal; fact candidate, dated).
- "the same five character file took the most expensive model 70x more tokens" in a hello-world eval [00:16:03] (his blog; fact candidate for cost-by-harness).
- Release cadence: monthly for 10 years, now weekly; "over 50 million users" [00:00:12] (fact candidates).
- Faster compiler: "10 times improvement" in builds [00:06:26].
## Against the course
- none found. He rejects "token maxing" and "spending every day using AI" as the goal [00:03:21]; consistent with a course that says the system matters.
## Usable material
- Failure, first-hand: the agent claims a UI looks perfect and it is misaligned; the first wrong step is a missing way for the agent to see its output. Good diagnosis step (find the missing feedback loop in the figure).
- Failure: VS Code used to do "yolo releases", all users on release day; staged rollout was added after.
- Prediction: "Release cadence goes from monthly to weekly. Which part is slowest next?"
