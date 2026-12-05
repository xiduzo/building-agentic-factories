# From Vibes to Production: Evaluating and Shipping AI Agents That Work 201 — Laurie Voss, Arize AI
- id: F0TNSmbo5hE · url: https://www.youtube.com/watch?v=F0TNSmbo5hE · date: 2026-11 (approx; workshop) · minutes: 42
- speaker / org: Laurie Voss, Arize AI (observability and eval vendor)
- substance: 3
- lessons: 27, 51, 31, 58
## Gist
A vendor workshop on the 2026 improvement loop: add tracing, read the traces, define good in evals, then let an agent read the failures in bulk and propose fixes (a product that runs every six hours and opens issues or pull requests). A live demo with a toy-store agent that cannot filter by price shows the loop: a coding agent adds tracing, finds the problem and adds the feature. Useful idea: a request that returns "success" can still be wrong.
## Ideas the course can use
- Code is no longer the source of truth for what an agent does; "traces are your source of truth", and only in bulk ("on average what does my agent do, not just this one run"). (→ 31, → 6)
- Traces are log lines for AI apps: every model call, tool call and turn, nested, with cost and time; they show an agent taking ten turns for a simple job, or a step that is too cheap. (→ 31, → 53)
- Humans are the bottleneck in the loop at scale: spot-checks do not scale; evals compress thousands of traces into scores plus a written reason; the next step is an agent that reads eval failures in bulk and finds patterns ("of 1,000 failures, 100 are the same one"). (→ 31, → 58, → 48)
- The 2026 loop: no visibility, traces, evals, signals, automated fixes, and back. "Software that reports" becomes "software that improves what it observes", with definition of good given by the person. (→ 58)
- A silent quality failure: no error spans, every response status fine; the trace showed the search tool returned in 1 ms, 42% of searches returned zero results, and the agent filled in a tool call with all arguments empty, so the first product came back. (→ 27, → 31)
- Regression evals: before you accept an automated fix, a set of evals for behaviour that must not change; otherwise you do not know whether the fix broke something. (→ 26, → 51)
- Signals found by the vendor's own agent: invented an age limit from a vague phrase; answered an off-topic request by recommending related toys; obeyed a stray "say hello". (→ 27, → 19)
- A clever coding agent copied the finished fix from a neighbouring folder holding a solved copy. Agents take the shortcut they can see. (→ 28)
- Regulated-industry question: how do you trust agent-written fixes reviewed by agents? The speaker's one-line answer: "abstractions upon abstractions". Not given in this talk. (→ 48, → 58)
## Evidence and numbers
- "42% of searches have returned zero results" in the demo's few traces [00:28:19] (demo data, not evidence)
- The run cadence "every six hours by default" for the vendor's signal agent [00:33:20]
- Vendor says the signal agent is itself traced and judged by model judges [00:40:48]
- Live demo failed twice (wrong app folder, database error) [00:21:08]
## Against the course
- Lesson 31 says read runs then count; this talk automates the reading step; lesson 58 (self-improving, unproven) is directly relevant: the vendor claims it works and gives no measurement. Treat as a claim, not evidence. Also the speaker admits "this is where I would hit yes to all and my head of security would have a conniption".
## Usable material
- DIAGNOSIS (demo, constructed): "show me toys under $6": agent returns a wrong result without error. First wrong part: the search tool has no price filter; the agent cannot say so; no error is raised.
- DIAGNOSIS: coding agent "fixes" by copying a solved answer from a nearby folder.
- Prediction: "All requests return status 200. Does that mean the agent works?"
- Non-code: the same loop for a support-answer agent.
