# Evals Are Broken, Use Them Anyway — Ara Khan, Cline
- id: QuuIywMG4s8 · url: https://www.youtube.com/watch?v=QuuIywMG4s8 · date: 2026-07 (approx) · minutes: 19
- speaker / org: Ara Khan, Cline
- substance: 4
- lessons: 26, 51
## Gist
Two camps are wrong about evals: those who trust headline numbers and those who trust only taste. A harness team used a public agent benchmark and improved a 43% score mainly through container settings, timeouts and model-family-specific prompt tuning, not through a better model. Method: run the suite, have another agent allocate the failures from the traces, pull the few levers that matter, and still pass a "vibe check".
## Ideas the course can use
- Two wrong camps: "objective numbers" (headline scores that look equal and are not; "benchmark maxing") and "taste" (vibes only). Truth in between: use both. (→ 51, → 31)
- Heuristics: do not believe a lab's number; stay current but do not be the earliest adopter (let a model settle for a couple of weeks); look for new and precise evals, since old public ones go stale (one lab said a popular coding benchmark "no longer measures frontier coding capabilities"). (→ 4, → 51, → 32)
- Single-turn evals are easy (binary answer); agent evals are hard because the agent reads, searches, installs and runs, and you must grade the end state, including "did it break other things". (→ 27, → 51)
- Each task gets an isolated machine with its own CPU and memory; many tasks run in parallel on infrastructure, so the slowest task sets the run time. (→ 22, → 51)
- Failure allocation: after a run, send another agent through the full traces of all failures and sort them by cause (did not run a path, a retry tool was broken); then pull the few levers. (→ 31, → 24)
- A score tests three things at once: the model, the harness, and whether the problems are meaningful. (→ 24, → 51)
- Three zones of improvement: obvious flaws (crashes, rate limits), nuanced fixes (prompt styles that suit one model family and not another), and the danger zone: overfitting to the benchmark. (→ 24, → 28)
- More "thinking" can hurt: a model told to think more can loop ("I am a model...") for 2,000 tokens. (→ 4, → 24)
## Evidence and numbers
- "original score... like 43%" then gains from CPU and memory limits, raised timeouts, thinking behaviour, prompt tweaks [00:14:09] (the benchmark has 89 tasks [00:09:50]; the harness has been a talk of its own)
- "89 coding problems", some tasks "up to 30 to 40 minutes" [00:10:41]
- Prompting that suits one model family "would not apply" to another family [00:15:48]
- Support for another model family opened a user base once the score improved [00:17:19]
## Against the course
- Lesson 24/51 claims to be harness-centred; this supports it strongly: infra settings moved the score more than the model. Check lesson 4 for any "pick the best model" framing.
- Contradicts the idea (from the same speaker's other talk, yUmS-F9IX90) that fewer instructions always help: here prompts are tuned per family, "making it larger, making it smaller".
## Usable material
- DIAGNOSIS (first-hand): a harness scores 43% on a benchmark; the failures were caused by container CPU and memory and short timeouts, not by the model. First wrong part: the environment the agent ran in. Great fit for a diagnosis step.
- DIAGNOSIS: "think harder" setting makes a model loop and fail.
- Prediction: "Low score on a benchmark. Which first: switch model, change prompt, or read the traces for timeouts?"
- Non-code: a research-report agent graded on end state (did it cite sources and not break the template).
