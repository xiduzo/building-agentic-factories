# Why AI Didn't Actually Make You Ship Faster — Gabriel Spencer-Harper, Meticulous
- id: HLTa7Vcs4X0 · url: https://www.youtube.com/watch?v=HLTa7Vcs4X0 · date: n/a · minutes: 11
- speaker / org: Gabriel Spencer-Harper, Meticulous (front-end verification vendor)
- substance: 3
- lessons: 48, 53
## Gist
If verification is not exhaustive, someone is spending time checking AI code and that is the new bottleneck, so you trade speed against bugs. His product records real user flows, replays a covering subset against the old and new build with network mocked, takes screenshots at each step and shows differences for a human or agent to judge. The useful idea is "show what changed, judge at review time" instead of writing assertions in advance.
## Ideas the course can use
- Test of confidence: "If an agent wrote this PR, would you feel comfortable pressing merge?" Most say no because checking all roles, flags and settings is hard work. (→ lesson 48)
- Assertions up front cannot cover the space of regressions; a before/after diff of behaviour lets you spot what nobody predicted. (→ lesson 48)
- Verification as bottleneck: with weak checks, a person somewhere carries the load; dependency bumps and sweeping refactors become safe only with exhaustive checks. (→ lesson 48, 53)
- Replay needs determinism: mocked inputs so a run repeats; isolated tests; remove sources of noise (clock, timers) so a difference means a real change. (→ lesson 51, 26)
- Choose replayed flows to maximise code coverage; but "code covered is not code tested" unless every step is observed. (→ lesson 51)
- Double-digit percentage of engineering time goes on maintaining end-to-end tests (speaker's claim). (→ lesson 47)
## Evidence and numbers
- No measured evidence given; customer logos only. "double-digit percentages of their time" on test upkeep [00:03:18] (vendor claim).
## Against the course
- none found
## Usable material
- Prediction: "Same input, 1,000 runs, different pictures. What is wrong?" (nondeterminism, not the change).
- Non-code: comparing before/after of a report or a campaign page across audiences, then judging the diff.
