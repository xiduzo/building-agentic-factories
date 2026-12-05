# Judge the Judge: Building LLM Evaluators That Actually Work with GEPA — Mahmoud Mabrouk, Agenta AI
- id: X4dEHRzBLmc · url: https://www.youtube.com/watch?v=X4dEHRzBLmc · date: unknown (not in meta) · minutes: 41
- speaker / org: Mahmoud Mabrouk, Agenta (LLMOps platform)
- substance: 3
- lessons: 27, 51
## Gist
A generic "is this a hallucination?" judge cannot know your policy, so it fails while the dashboard looks fine. Build one narrow, yes/no judge per error type, taught from expert notes that give a reason, then tune its prompt with an automatic prompt optimizer. The demo got a modest gain only, and the speaker says the data and the first steps are the hard part.
## Ideas the course can use
- Metrics come from your own use case and its experts, not from generic labels like "hallucination". Experts read traces, write what failed, then group failures into types. (→ lesson 31)
- One judge per error type (policy, style, information, tool use), not one judge for "success". (→ lesson 27)
- Yes/no with a reason, not a 1-5 score: even two humans do not agree on a score. The reason in the expert's note is what the judge learns from. (→ lesson 27)
- Calibrate the judge against human labels, with train and validation split by task. (→ NEW: "test the judge", also lesson 51)
- Start the judge biased toward "all fine" and let the evidence move it; a seed that makes the judge guess its own rules was hard to repair. (→ lesson 51)
- Weak models failed as judge and as improver; a strong model for the improver and a cheaper one for the judge is the usual split. (→ lesson 51)
- Cost warning: small experiments cost "$2 or $300"-class sums in tokens because traces are long. (→ lesson 51)
## Evidence and numbers
- Judge accuracy 69% to 74% on validation; share of "compliant" verdicts fell from 98% to 64% [00:32:45] (fact candidate: calibration is slow and partial)
- Data: 599 airline support traces, 62% compliant, split 480 train and 112 validation [timestamp not checked]
- "Miscalibrated evals are worse than no evals" (video description) (fact candidate: the claim in the title card)
- GPT-4o-class small model for both roles "a complete failure" [00:34:53]
## Against the course
- none found. Note: this talk shows a calibrated judge still ends far from human-level (about 74% against a 95% goal), so lesson 27 should not promise that calibration solves it.
## Usable material
- Diagnosis: a stock "hallucination" judge in production, customers complain, traces show failures; the judge prompt contains no policy.
- Non-code: a support agent that cancels a booking without checking the cancellation rule.
- Explanation prompt: why does an expert's written reason matter more than the label?
