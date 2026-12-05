# Bounded Autonomy: Between Free Will and Determinism — Angus J. McLean, Oliver
- id: t4359sKBu4w · url: https://www.youtube.com/watch?v=t4359sKBu4w · date: unknown (not in meta.json; mentions 2026 models) · minutes: 17
- speaker / org: Angus J. McLean, AI director at Oliver (an advertising agency working mostly with generative AI)
- substance: 3 (a rare non-code setting with real volume; the "bounded autonomy" idea is loose, but several small points are usable)
- lessons: 18, 49
## Gist
McLean runs agent work for strategy and creative teams in advertising. His advice: slow down, because the core limits of models have not changed; treat context as a soft constraint that shapes the model; keep it simple; and give yourself constraints on purpose. The title's "bounded autonomy" is mostly an attitude, not a mechanism.

## Ideas the course can use
- Context is a soft constraint, a harness is a hard one: choosing what the model sees (give it good documentation instead of the open web) steers it, but does not enforce anything. (→ lesson 18)
- Most tools are "band-aids" around model limits: temporary and superficial. This is the same idea as "each harness part is a guess". (→ lesson 24)
- The problem moved from too little context to too much: "the challenge is no longer getting context in, but ... keeping the noise out". Ask how little context still gets the task done. (→ lesson 16)
- A model with search is easily fooled by promotional pages: it soaks up what competitors wrote about themselves, not what consumers say. A failure mode for a research agent in any field. (→ NEW: source quality as a harness problem)
- Simple beats clever: a complicated CV app was beaten by asking for plain HTML. "Models ... tend towards complexity." (→ lesson 24)
- "Don't automate a job unless you can do it yourself." (→ lesson 48, → lesson 49)
- Workflows often beat free agents because work breaks into small repeatable chunks. (→ NEW: when a fixed workflow beats an agent)
- Use several shapes for the same content: text for people, a graph for links, clusters for big text, folders for fast retrieval, a timeline when time matters. (→ lesson 16)
- Wrong output is costly at scale: a poorly received asset scaled out harms a brand as much as a good one helps. (→ lesson 49)

## Evidence and numbers
- "around 4,000 assets a day for more than 200 brands" [00:01:44] (his employer's claim; fact candidate for scale of non-code agent work, needs a source).
- Media spend "anything ranging from 20 grand to a few million" behind assets, so performance can be measured [00:01:44].
- "50,000 tweets clustered and then organized into essentially strategies" [00:15:32] (a demo of the analysis).
- "that was over a 10x improvement. I'd say it's probably a 100x" for plain HTML over his app [00:10:58] (anecdote).
- Claims about model understanding ("don't actually understand") are opinion.

## Against the course
- The course teaches guardrails as the answer; he stresses restraint in the design (less context, simpler build) and does not describe a hard gate. This nuance fits lesson 24 more than 18.
- A speaker remark that context windows "will never be enough" because knowledge doubles "every 12 hours" [00:06:25] is unsupported; do not use it.

## Usable material
- Non-code case: an agency agent that localises an ad for two cities; explanation prompt: what does a person check before 4,000 assets ship?
- Diagnosis: a competitor-research agent produces a market summary that repeats competitor press language. Find the step where the work first went wrong (the search source).
- Prediction: with a small question and a huge context, does the answer improve?
