# [Full Workshop] Building Metrics that actually work — David Karam, Pi Labs (fmr Google Search)
- id: jxrGodnopHo · url: https://www.youtube.com/watch?v=jxrGodnopHo · date: 2025-12 (approx; mid-2025 workshop) · minutes: 40
- speaker / org: David Karam and a colleague, Pi Labs (eval tooling vendor, ex-Google Search)
- substance: 3
- lessons: 27, 51
## Gist
A workshop in which the vendors argue that evals are mostly metric design: break a vague goal ("is it good") into many small, checkable signals, combine them with weights, and calibrate the result against user thumbs up and down. The hands-on part uses their own scoring product, so most of it is a tool tour. The method is the useful part.
## Ideas the course can use
- Start with vibe testing; it "gets you a very long way". Then layer in tracing, code-based checks, human review and model judges, in order of cost and return. Each is a tool in a toolbox, not good or bad. (→ 31, → 51)
- Scoring system: many small signals (they say Google search used around 300; most teams think of four) combined into one score. Low-level signals are objective and often plain code; higher up they become subjective. Variance falls and you can slice by fine-grained cause. "Is this helpful?" delegates the judgement to the judge. (→ 27, → 51)
- Start with 5 to 10 signals known to correlate with goodness; add more each time debugging finds a problem. So "I have evals or I don't" becomes a set you keep growing. (→ 51)
- Calibrated versus uncalibrated metrics: a metric is not good or bad in itself; check that a high score matches thumbs-up from users, with a confusion matrix. (→ 27, → 31)
- Signals can be weighted critical, major, minor; "if something fails, fail everything" (like spam) versus "if it passes, do not add much". (→ 27, → 49)
- Standard evals (helpfulness, harm, hallucination) are only guardrails; real quality is nuanced, e.g. a trip plan that excites rather than a bland plan. (→ 27)
- Good evals as the home of domain knowledge: with a trusted score you can use it to compare models, compare prompts for regressions, and pick the best of several samples online ("best of n") for a lift without changing the prompt. (→ 51, → 47, → 58)
- Model judges built as ordinary generators are creative and noisy ("not what you want from a judge"); they claim a dedicated scoring model gives the same score twice, scores before it explains, and runs in about 50 ms, so it can run online. (vendor claim) (→ 27)
- Audience pain: defining the correct answer; validation now takes "80% of feature time" instead of 30%; manual review is labour; model judges "not accurate". (→ 27, → 48)
## Evidence and numbers
- "Search had 300 metrics" versus "maybe people think of four" [00:06:40] (anecdote)
- Scorer runs "20 dimensions... sub 50 milliseconds" [00:31:00] (vendor claim)
- "120 examples" with user thumbs labels in the exercise [00:28:04]
- Validation "took 80% of feature development time" (an audience member) [00:02:24] (anecdote)
## Against the course
- Lesson 27 (work with no pass or fail) may promote rubric-based model judges; here the vendor says plain model judges are poor judges and a dedicated scorer is better. Contested and commercial; tension with wHhlvcQgi9M, which uses a model judge with a rubric and reasoning.
- Also "evals are not testing in the classic sense" versus WXy8Yy9xGss (evals are tests).
## Usable material
- Prediction: "Ten small metrics versus one 'is it good?' score. Which is steadier across reruns?"
- Explanation prompt: why check a metric against thumbs-up data before you trust it?
- Non-code: meeting summary scored on: has action items, has title under 20 words, valid structure, includes insights.
- Mostly tool demo; no failure story.
