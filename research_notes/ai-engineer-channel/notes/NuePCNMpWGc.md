# Can LLMs generate Enterprise Quality Code? — Prasenjit Sarkar, Sonar
- id: NuePCNMpWGc · url: https://www.youtube.com/watch?v=NuePCNMpWGc · date: unknown · minutes: 15
- speaker / org: Prasenjit Sarkar, Sonar (code quality vendor)
- substance: 3 (a useful split between "passes tests" and "good code", then a product tour)
- lessons: 31, 48
## Gist
Public scores for coding models measure whether the code passes tests. Sonar ran 4,444 Java tasks through many models and analysed the code for bugs, security flaws and complexity. Models with the best pass rate wrote far more code, and in some cases more flaws per million lines. Their answer: guide, verify, solve, with a static check that runs in seconds before commit.
## Ideas the course can use
- Pass rate is not code quality: tests show function, not security, upkeep or complexity. Measure both. (→ 31, → 48)
- Newer, stronger models wrote more lines for the same tasks (some over a million lines against under 250,000 for an older model), with more complexity. (→ 48)
- Two kinds of complexity: count of branches versus how hard a human finds it to read. Review cost follows the second. (→ 48)
- Fix rates: fewer old kinds of flaw but "finer" flaws that are hard for a person to see. (→ 48)
- Run a fast deterministic check at the earliest point: seconds before commit, not minutes in CI. Findings go straight back to the agent. (→ 26, → 42)
- Remediation loop: the fix agent re-runs analysis and build, and discards a fix that fails. Never hand over a fix that has not passed the gate. (→ 26)
- Why code is flawed: mixed-quality training data, probabilistic output, limited context about your system, not explainable. (→ 20)
## Evidence and numbers
- "55% of the developers are now using regularly some of the AI agents" (Pragmatic Engineer survey, March 2026) [00:01:00] (fact candidate; check source)
- Top pass rate "84.17%" for one model [00:03:48]; the same model wrote "307,000 lines" and "614 bugs per million lines" [00:04:10]
- One model "300 security issues per million line of code"; two others wrote "1.2 million lines" for the same tasks [00:04:49]
- "CI runs takes about 1 to 5 minutes and this analysis is going to take about 1 to 5 seconds" [00:12:00] (vendor claim)
- 53+ models on the leaderboard [00:07:04]; all Java tasks, so narrow.
## Against the course
- none found. Vendor sells the checker; the findings are Java-only and the numbers are theirs.
## Usable material
- Prediction: a model with the highest test pass rate: will it have the fewest flaws per million lines? (no)
- Non-code: a report that is "accurate" but 3 times longer and harder to read than last quarter's.
- Explanation prompt: why does more code per task raise review cost even if every test passes?
