# Evals Are Not Unit Tests — Ido Pesok, Vercel v0
- id: L8OoYeDI_ls · url: https://www.youtube.com/watch?v=L8OoYeDI_ls · date: 2025-12 (approx; mid-2025 talk) · minutes: 15
- speaker / org: Ido Pesok, engineer on a vibe-coding product, Vercel
- substance: 4
- lessons: 26, 51
## Gist
Using a toy app (counting letters in fruit names) he shows why a prompt that "worked ten times" still fails in production: users ask things you did not imagine, and 95% of the app works 100% of the time while the key 5% fails. His frame: an eval is a court (the space of user questions), with data (the points), a task (how you shoot), and a score (did it go in). Know the court, keep scores simple, put evals in CI.
## Ideas the course can use
- Demo-savvy: an AI app looks good in a demo and in ten test runs, then fails on a user's odd query. Ten passes is not evidence. (→ 26, → 31)
- The court: each point is a user query, labelled made (blue) or missed (red), farther from the basket means harder; the court has boundaries. Understand the court first. (→ 51)
- Two traps: out-of-bounds evals (queries users never ask) and a concentrated set of points (all easy, or all in one corner). Cover the whole court. (→ 51, → 27)
- Where data comes from: thumbs up/down (noisy but useful), a weekly read of about 100 random log samples, community forums, social media. "There really is no shortcut here." (→ 31, → 51)
- Constants in data, variables in the task: keep the user questions fixed and vary system prompt, retrieval, pre-processing; share the same code between the eval and production ("practice like the game"). (→ 51, → 24)
- Lean to deterministic pass or fail scoring; over-engineered scores are hard to share and debug. Ask: "what am I looking for to see if this failed?" Where code cannot tell, human review is fine. (→ 26, → 27)
- A scoring trick: add "answer in these tags" to the eval prompt only, to make string matching easy. (→ 26)
- Evals in CI give a report per pull request: did it turn more tiles from red to blue, or fix one part and break another? (→ 51, → 44)
- Improvement without measurement is limited and imprecise. (→ 51)
## Evidence and numbers
- "crossed 100 million messages sent" for the product [00:00:52] (vendor fact, dated; not for lessons)
- The toy story: right three times; after a long prompt, ten of ten; still failed on a list of eight fruits (said five) [00:03:59]
- "95% of our app works 100% of the time... it's that most crucial 5% that can fail on us" [00:04:50]
- Run evals "every day at least" or on a schedule [00:14:29]
## Against the course
- Title claims evals are not unit tests, but the talk then recommends pass-fail scores and CI, close to what lesson 26 says. The difference is the data set (the court), not the checker. Note a terminology trap rather than a conflict.
## Usable material
- DIAGNOSIS (first-hand, toy): the team tests twice, then ten times, then ships; a user posts a list of eight fruits. First wrong part: the test set (not the prompt): it had no hard queries from the court.
- Prediction: "A prompt passes 10 of 10 hand tests. How likely is it to hold on real users: why not?"
- Non-code: a travel-booking or invoice-coding agent, where each question is a point on a court; boundaries are what the agent is not meant to do.
- Explanation prompt: what would your court look like for a refund agent? Name one out-of-bounds and one hard point.
