# CI in the Era of AI: From Unit Tests to Stochastic Evals — Nathan Sobo, Zed
- id: WXy8Yy9xGss · url: https://www.youtube.com/watch?v=WXy8Yy9xGss · date: 2025-12 (approx; content mid-2025) · minutes: 15
- speaker / org: Nathan Sobo, co-founder, Zed (code editor)
- substance: 4
- lessons: 26, 27, 51
## Gist
A team that tests everything deterministically met a model in the loop and had to accept random behaviour. Their process: start with a large, data-style eval, shrink it to a "stochastic unit test" that runs 100 to 200 times with a pass threshold, find the specific failure, and turn it into a plain deterministic test plus a code fix. Most of the failures were "stupid things the model will try to do", not machine learning problems.
## Ideas the course can use
- An eval for a software team is a test that passes or fails, not an input-output table. Same tools, same CI. (→ 26, → 51)
- Zoom path: big eval fails with "a million ways it could go wrong" → narrower stochastic test of one aspect → deterministic test of the harness code that handles the model's quirk. (→ 26, → 31)
- Stochastic test with a threshold: run the same test 200 times and require 100% to pass, or the build fails. The watermark is a chosen threshold. (→ 26, → 51)
- Bounded non-determinism: random chunking of input into arbitrary pieces tests a parser; a simulated scheduler replays an interleaving that failed. (→ 26)
- The robust harness absorbs the model's habits: empty "old text" tag, mismatched closing tags (about 40% before a prompt line, 95% right after, "still that last 5%"), flattened indentation (renormalised by a computed delta), double-escaped newlines. Fix with a prompt line for most, code for the tail. (→ 9, → 18, → 24)
- A search tool that returned only a matching line was not enough; expanding the match to code boundaries improved the agent: an algorithmic fix found via a stochastic test. (→ 9, → 15)
- Fuzzy matching (approximate string match) saved many tool-call failures. (→ 9)
## Evidence and numbers
- "without an empirical approach... Zed would crash every 8 seconds" [00:00:49] (hyperbole; do not use as fact)
- "we run 50 different iterations... every random interleave" [00:01:34]
- "run this eval 200 times... we want 100% of these 200 examples to pass or this test should literally fail the build" [00:05:38]
- "initially 40% of the time we were getting this mismatch... moved that by saying always close all tags properly to like 95%" [00:09:09] (fact candidate: prompt rules fix most of a failure, not all)
- "we so far haven't needed to use special external tools or eval frameworks" [00:13:16]
## Against the course
- none found. Complements lesson 26 (pass or fail) with a statistical form of pass or fail; check that 26 does not say "evals are different from tests". Here they are the same, with a threshold.
- The "100% of 200" threshold is a choice that might clash with an "accept some failures" view in 51; note the nuance.
## Usable material
- DIAGNOSIS (first-hand): an edit tool fails 40% of runs. First wrong part: model emits mismatched closing tags; a prompt line cut it to 5%; the rest needed parser tolerance. A diagnosis step: which fix belongs to the prompt and which to the harness?
- DIAGNOSIS: the model flattens indentation in replace blocks; edit "fails to match" though text is right.
- Prediction: "A prompt rule cuts a failure from 40% to 5%. Is it fixed?"
- Non-code: a report-template filler that mis-formats dates; same two-layer fix.
