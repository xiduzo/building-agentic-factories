# Autonomous Agents for Scientific Tasks - Sina Shahandeh, Radicait
- id: XLEYtv3cMlw · url: https://www.youtube.com/watch?v=XLEYtv3cMlw · date: unknown (not in meta) · minutes: 19
- speaker / org: Sina Shahandeh, Radicait (medical imaging model work)
- substance: 3
- lessons: 34, 35, 58, 27
## Gist
A "hill-climb" loop (change code, run, check a metric) works well until it saturates: the agent runs out of ideas and only tunes parameters. The fix is to have the agent first write a linked document tree of the problem's parts (data, architecture, loss, metrics, scripts), then propose changes per part, and have a stronger or different model critique. A different model can also review images when a number alone cannot judge them.
## Ideas the course can use
- The loop saturates on ideas, not on labour: implementation is cheap, hypotheses are the bottleneck. (→ lesson 34, 58)
- Break the problem into a hierarchy written as documents before searching; each part becomes a place to change. A plan file made for ideas. (→ lesson 35)
- Without that scaffold the agent tunes known settings and never tries a radical change (his example: from stacked flat slices to a full 3D model). (→ lesson 58)
- Use another model as critic after each round: "this is what we implemented, this is the outcome, what would you do next". (→ lesson 30)
- Where a metric is not a number (is the lung mask right?), call a model that sees images as the check. Work with no clean pass or fail. (→ lesson 27)
- Honest limits: models cannot yet see small clinical findings such as a lung nodule; they lack training on scientific images. (→ lesson 32, 58)
- He expects the trick to fade as models are trained to break problems down themselves. (→ lesson 24, every harness part is a guess)
## Evidence and numbers
- "no LLM today is able to identify [the nodule] very well" [00:17:00] (speaker's claim from own use; label as claim)
- Task: a model that makes a PET-style image from a CT scan [00:03:01] (context only)
## Against the course
- Lesson 34 praises the simplest loop that keeps going; here the simple loop plateaus and needs structure. Nuance for 34 or 58: simple loops stall on open-ended search.
## Usable material
- Prediction: after 50 runs the score stops rising; does a bigger budget, a new model, or a map of the problem help?
- Diagnosis: loop reports "no more ideas"; find the point where only parameters were ever varied.
- Non-code: a campaign test loop that only varies subject lines and never the offer.
- Explanation prompt: why is the idea, not the work, the bottleneck in open-ended search?
