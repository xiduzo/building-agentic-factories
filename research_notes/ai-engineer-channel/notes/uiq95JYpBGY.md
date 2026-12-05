# Productionizing GenAI Models – Lessons from the world's best AI teams: Lukas Biewald
- id: uiq95JYpBGY · url: https://www.youtube.com/watch?v=uiq95JYpBGY · date: unknown (2023-24) · minutes: 23
- speaker / org: Lukas Biewald, Weights & Biases
- substance: 3
- lessons: 51
## Gist
AI is easy to demo and hard to productionize, because the work is experimental and non-deterministic, not linear like software. Biewald shows a home voice assistant he built: accuracy rose from 0% to 98% through prompt work, a model switch, feedback on errors and fine-tuning. His lesson: build the evaluation framework first, ship a light prototype, and record every experiment.
## Ideas the course can use
- Software work is linear (add features, things improve); model work is a run of experiments where each change helps some cases and hurts others. (→ lesson 51)
- "Testing by vibes" cannot tell 75% from 79%, so it blocks a second version and any model swap. (→ lesson 51)
- Three kinds of eval set: must-never-fail cases at 100%, a quick set (20-30 seconds) for each change, a large nightly set. (→ lesson 51)
- The learning is the IP: failed experiments must be recorded, or a colleague repeats them. Track passively, since people forget to write things down. (→ lesson 51; → NEW: experiment log as factory memory)
- Metrics must correlate with user value; real production teams end up with thousands of metrics. (→ lesson 51)
- A learner who asks "RAG or fine-tuning?" has no eval; with one the answer takes little time. (→ lesson 51)
## Evidence and numbers
- "0% accuracy" with default prompt; 11% with a chat-tuned model; 75% after reading errors; 79% after swapping to a newer model; 98% with fine-tuning [~00:08:00-00:12:00] (illustrative story)
- "70%" of the room had LLM apps in production (audience show of hands) [00:00:00]
## Against the course
- Biewald says "you're never going to have a CI/CD test that's meaningful or 100% passes". Nuance for lessons that treat checks as gates: use thresholds and trends, not all-green.
## Usable material
- Prediction: "The team switches to a newer model. Without an eval, can they know if it is better?" 
- Explanation prompt: why does a vibe check fail between 75% and 79%?
- Failure story: a CEO tested "by vibes" and could not release a v2; a year later he ran many evals.
