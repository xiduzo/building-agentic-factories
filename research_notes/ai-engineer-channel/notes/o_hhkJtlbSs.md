# Software Development Agents: What Works and What Doesn't - Robert Brennan, OpenHands
- id: o_hhkJtlbSs · url: https://www.youtube.com/watch?v=o_hhkJtlbSs · date: unknown (2025) · minutes: 17
- speaker / org: Robert Brennan, OpenHands (open-source coding agent)
- substance: 3
- lessons: 6, 19
## Gist
A practical guide to using coding agents: understand the loop (model, action, feedback), start with small tasks that have a clear definition of done, be specific, throw away bad runs, and always review. He says engineers will code less but still think about users and architecture.
## Ideas the course can use
- The agent is a loop: ask the model for the next step, act in the world, pass the result back. (→ 6)
- Start small: one commit, a clear "done", easy for you to verify (failing test, lint, merge conflict). Grow tasks as your sense grows. (→ 6, → NEW: choosing the first task)
- Tell the agent what and how: frameworks, files, test-first. It is more accurate, faster and cheaper. (→ 12)
- Code is cheap, so throw away a run that is far off and restart with what you learned; keep iterating when it is close. (→ NEW: when to restart)
- Trust but verify: review output and run it. Skipping review grows tech debt and duplicates. (→ 19, → 23)
- Accountability: early on, PRs showed as owned by the agent, so the human could approve their own PR and nobody owned failures. Now the person who triggers it is named on it. (→ 19, → NEW: who owns agent work)
- Credentials tightly scoped, least privilege; run in a container. (→ 18)
## Evidence and numbers
- "50% of the time I'll just throw it away ... 50% ... I just merge it" [00:09:41] (speaker's own rough rate for overnight ideas)
- "90% of my code now goes through the agent" [00:08:28] (self-report, not data)
- Good day-one uses: merge conflicts, PR feedback, small bugs, infra changes, migrations, failing tests, test coverage (list from experience).
## Against the course
- None found. Internal tools may be vibe-coded without line review; production code must not. That nuance suits the course.
## Usable material
- DIAGNOSIS: an agent-owned PR was approved by the person who triggered it; the first wrong step is the ownership rule.
- Non-code: "small chores with a clear check" translate to reformatting a report, fixing a broken formula.
- Prediction: rank tasks by suitability for a first agent run.
