# AI Writes Code Faster Than Uber Can Merge It
- id: hX140a5klW0 · url: https://www.youtube.com/watch?v=hX140a5klW0 · date: n/a · minutes: 28
- speaker / org: Preetam Dwivedi and Manjari Akella, Uber developer platform
- substance: 4
- lessons: 48, 40 (also 37, 49, 45)
## Gist
Uber's merge queue kept the main branch always green by testing combinations of changes. When AI-made changes raised the rate, wait times grew to hours. They added admission gating, a deferred queue, and "conflict relaxation" (allow weakly overlapping changes to land in parallel). That lets some bad combinations land, so a second system validates main after landing and alerts a person. Trade: some pre-merge safety for throughput, bought back with post-merge checks.
## Ideas the course can use
- Why a merge queue exists: two changes each pass alone but fail together; test the combination. (→ lesson 40)
- Queue pressure: more arrivals made wait time jump, not rise gently. (→ lesson 40, 41)
- Shape traffic: small changes in, expensive changes held or deferred to off-peak; the person becomes the scheduler unless a deferral queue does it. (→ lesson 40)
- Rank overlap strength; keep strong links, drop weak ones to get parallelism. Every relaxation is a safety trade. (→ lesson 40, 49)
- Post-landing validator keeps a "verified" pointer behind main; on failure, page the on-call to fix or revert. (→ lesson 45, 53)
- Hybrid: check what matters before merge, everything after. Recovery is still manual. (→ lesson 49)
## Evidence and numbers
- 5,000+ developers, about 36,000 commits and 27,000 PRs a week in six monorepos [00:01:01].
- January 2026 about 90 lands an hour; March about 130 (44% up, AI-driven) [00:05:50]; P95 land time 30 minutes to 3 to 4 hours [00:06:27].
- Admission gating: 130 to about 160 an hour (20%+) [00:09:48]. Conflict relaxation: about 160 to nearly 250 (50%+) [00:18:09].
- End state: about 300 lands an hour at P95 about 30 minutes, "233%" over January [00:24:00] (fact candidate: queue throughput at one company; will age).
- Honest cost: "some combinations of changes will land untested" [00:18:45].
## Against the course
- Nuances lesson 49 and any "never merge untested" reading: a mature team chose to land some combinations untested and validate after. Add as a deliberate trade, with post-landing check.
## Usable material
- DIAGNOSIS: trunk is red though every PR was green; fault is no combined test; clue is two PRs merged in sequence.
- Lever: arrival rate versus wait time; and "overlap threshold" versus throughput and risk.
- Prediction: "arrivals up 44%: does wait rise 44%?" (it rose several times).
- Non-code: two editors change the same budget table; both versions fine alone.
