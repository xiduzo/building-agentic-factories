# The Benchmarks Game: Why It's Rigged and How You Can (Really) Win — Darius Emrani
- id: EnT4Wej5M5k · url: https://www.youtube.com/watch?v=EnT4Wej5M5k · date: unknown · minutes: 11
- speaker / org: Darius Emrani, Scorecard (CEO; earlier eval work on self-driving and rockets)
- substance: 4 (clear list of how public scores mislead, plus a short recipe)
- lessons: 31
## Gist
A benchmark is a model, a test set and a metric. When one score moves money and fame, people game all three: they compare a best set-up to rivals' standard set-ups, they get early access to the questions, and they tune for charm over accuracy. The advice: stop chasing public scores and build a small eval from your own real queries.
## Ideas the course can use
- A benchmark has three parts (model, test set, metric); ask what was held equal on each. (→ 31)
- Apples to oranges: the same model run 64 times with a majority vote is a costlier set-up than one run; a fair chart shows cost next to score. (→ 31)
- Test-set leak: whoever funds a benchmark may see its questions, which harms trust even if no one cheats. Rotate questions to avoid overfit. (→ 31)
- Style beats substance: a long, flattering answer that was wrong won a human-vote arena; with style (length, format) controlled, the order changed. (→ 31)
- Goodhart's law: when a measure becomes a target it stops being a good measure. (→ 31)
- Your own eval: a handful of real production queries beats a hundred academic ones; choose quality, cost and latency; test the top few models on your data; repeat. (→ 31)
- Compare on the same budget and show all attempts, not the best run. (→ 31)
## Evidence and numbers
- "27 different versions" of one model entered in an arena before public release [00:04:26] (fact candidate: arena tuning; check source)
- Style control: two models "dropped out" of the top and another "tied for first" [00:05:10]
- "39% of score variance in SAT scores is just essay length" [00:05:30] (speaker's claim; verify)
- "Taking five actual queries from your production system is worth way way more than 100 academic questions" [00:09:00] (opinion)
## Against the course
- none found. It backs a lesson that says "do not pick a model by leaderboard".
## Usable material
- Diagnosis idea: a vendor chart shows its product best. First wrong step: the chart compared its tuned set-up to the rivals' default set-up.
- Non-code: a hiring test everyone can prepare for (SAT analogy); a test where long essays win.
- Prediction: if you rotate the test questions every month, will leaderboard scores rise or fall? 
- Explanation prompt: why is "test the top five on your own data" better than "take the top of the board"?
- Note: speaker sells an eval platform; the claims about named firms are his.
