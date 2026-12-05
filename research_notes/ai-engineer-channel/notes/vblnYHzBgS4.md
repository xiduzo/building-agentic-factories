# 5 Voice Agent Failure Modes You'll Hit in Week One - Venky B, Plivo
- id: vblnYHzBgS4 · url: https://www.youtube.com/watch?v=vblnYHzBgS4 · date: unknown (not in meta) · minutes: about 18
- speaker / org: Venky B, founder and CEO, Plivo (voice platform)
- substance: 3
- lessons: 44, 48, 56, new (voice agent pipeline and failures)
## Gist
A voice agent that works in a demo breaks in production at five places: latency, brittle transcripts, collecting data, speech output, and turn taking. The most general advice: treat data collection like a typed form with validation and test each field like a unit, and put a normalising layer between each stage of the pipeline.
## Ideas the course can use
- Pipeline of stages: speech to text, model, text to speech, with turn detection between. Each stage has its own failure mode. (→ lesson 44 pipeline view; → NEW: voice as a factory example)
- Latency, cost and intelligence trade off. Thinking time that improved models is "off by default" because the budget is hundreds of milliseconds. (→ NEW or lesson on trade-offs: a lever for speed against quality)
- Assume the first stage is brittle: a clean demo hides noisy, accented, domain-word input. Fix: add words only when the call state needs them; post-process with a model that knows the domain. (→ lesson 48, 58)
- Data collection as a typed form: decide the shape before you ask (phone number field, date-time field), validate, confirm by spelling back. Accuracy went from "30% to like 95%". (→ NEW: "shape the output before asking"; → lesson 56 checks)
- Evaluate per field like a unit test, not only with long end-to-end runs. (→ lesson 56, 58)
- Normalise between stages (strip markdown and emoji, set pronunciations, slow down on names) in your own layer so a stage can be swapped. (→ lesson 44)
- Mixed small talking model plus larger tool model. (→ lesson 44, minor)
## Evidence and numbers
- "over a billion voice calls each month" on the platform [00:01:50 approx] (vendor claim).
- Most teams land at 750 ms to 1.2 s time to first audio; the advertised target is under 550 ms; above 1.2 s users hang up [about 00:04:00] (fact candidate: latency bands; needs a source and review date).
- Best speech recognition "4 to 6% word error rate" on known sets; real noisy calls end up in double digits [about 00:09:00] (fact candidate).
- Frontier model p95 first-token time "upwards of 1.2, 1.3 seconds" [about 00:05:30] (dated; do not use).
## Against the course
- none found; product and model names must stay out of lessons.
## Usable material
- Diagnosis: caller says "next week Wednesday 8"; agent books the wrong day. First wrong step: free text where a date-time field with the current date was needed.
- Prediction: a phone number arrives with a letter "E" in it; what should the agent do?
- Lever: tighten the latency budget against model quality.
- Non-code analogue: intake form for any request.
