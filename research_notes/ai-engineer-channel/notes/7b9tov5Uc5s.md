# Rebuilding CI for AI-Scale Commit Volume — Gautam Korlam, Sonar
- id: 7b9tov5Uc5s · url: https://www.youtube.com/watch?v=7b9tov5Uc5s · date: unknown · minutes: 19
- speaker / org: Gautam Korlam, principal engineer at Sonar (earlier co-founder of a PR-review startup; ten years on build and merge systems at a ride-hailing company)
- substance: 5
- lessons: 44, 48
## Gist
The queues of a factory (build, test, review, approval, merge) were built for human speed and become the limit when agents open many PRs. He draws on a past monorepo where thousands of changes a day made a single-file queue take up to 20 days, and on today's growth in PR volume. He gives remedies (fast CI, shift checks left, tiered review, auto-approve by policy) and a list of what to record on each PR for audit.
## Ideas the course can use
- Two ways to merge fail at volume: serial merging, which can take days, or merging freely, which keeps the main line red because changes that pass alone break each other when combined. A merge queue tests likely combinations in parallel, and ejects the change that breaks. (→ 44, → 48)
- "The factory line that exists today was built for human speed" [00:04:52]; with agents, rebuilds, flaky tests, review and approval all slow down at once. (→ 48)
- Review becomes the queue: "a lot of folks are just rubber stamping them because they cannot keep up" [00:06:23]. (→ 48, → 41)
- Repair round trips: a recorded CI failure forces a loop (read logs, find cause, fix, push, wait) and humans do not look until CI is green. (→ 44)
- Remedies: make CI fast (cache, shard, parallelise) so repairs are cheap; move expensive checks after merge, or to the left (earlier); give several quick review passes and let AI approve low-risk changes. (→ 44, → 48)
- Approve by policy: dependency bumps without breaking APIs, documentation, security patches, internal tooling can be auto-approved; payments and authentication need a human; the agent that made a change must not approve it, and neither may the person who prompted it ("zero trust"). (→ 41, → 48)
- A record on the PR as system of record: which agent made it, where it came from, which session, who started it (automation or person), the test report (not just a status), how each finding was resolved, any override with a reason, and who approved. CI logs expire, and a force-push after a flaky rerun leaves "just an approval stamp". (→ 44, → 45)
## Evidence and numbers
- Up to "20 days" to serialize merges in one monorepo [00:00:00] (his past experience).
- "at least 13% of PRs had a recorded CI failure" on their platform [00:06:23] (vendor data; fact candidate with source needed).
- PR volume "growing 25% month over month" on their platform; their own commit rate "almost 10x" in three years [00:03:17] (vendor data).
- CI cut from about ten minutes to under one minute for incremental steps [00:11:06] (their own).
- Most of the P90 time from PR to production was spent in review [00:11:06].
## Against the course
- none found. Note that his "approve low-risk changes automatically" goes further than a cautious lesson on human review; pair it with the control that the author may not approve.
## Usable material
- First-hand failure 1: a feature-flag change let drivers on the platform without the proper checks, and the company "lost the license to operate in London"; the fix was a lineage question on every change: does it touch London, and what controls apply [00:09:32]. A DIAGNOSIS candidate (first wrong step: a flag change passed through a pipeline with no policy check). Non-code at heart: any regulated work.
- First-hand failure 2: a shared test database used with parallel test runners without guards; busy CI caused cross-contamination and flaky tests; a reviewing agent caught it on the PR [00:12:42].
- Prediction: "Agents open ten times more PRs. Which queue fills first?"
