# Your Automation Is Overthinking It — Chibi Vikram & Kevin Bernstein, UiPath
- id: L7hEflQAQeg · url: https://www.youtube.com/watch?v=L7hEflQAQeg · date: not in meta (2026 AI Engineer event) · minutes: 16
- speaker / org: Chibi Vikram and Kevin Bernstein, UiPath (vendor demo of a workflow tool)
- substance: 3
- lessons: 8, 44
## Gist
Not every step needs a general model. They place a small, very fast "decision" model between plain code and a full agent. A fraud demo uses fixed workflow steps, fast yes/no judgments, and one slow investigating agent only when needed. They also say overnight automated search found better ways to use the small model, and that an expensive model can be used once to design categories, then dropped.

## Ideas the course can use
- Three tiers for a step: deterministic code, a fast judgment, a deeper agent. The workflow, not the agent, decides when to hand up. (→ lesson 8, 44)
- Fast model asks "do I have enough information?"; if not, hand off to a slower agent that calls tools, then ask again. (→ lesson 8)
- Hill climbing: use an existing eval set with an agent that tries strategies overnight and keeps what raises the score. (→ lesson 24/27, NEW: improvement loops)
- Tournament pattern: instead of scoring each chunk alone, many cheap calls compare groups and promote winners round by round. Weak parts can beat a strong part in a better structure. (→ lesson 24)
- Distil a costly model: an LLM proposes about 15 categories; the cheap model sorts all mails; check which buckets are empty or overfull; the LLM fixes them; repeat. Then the final flow needs no LLM. (→ lesson 8, 44; NEW: design once, run cheap)
- Final flow: category maps to a team mailbox; plain routing. (→ lesson 44)

## Evidence and numbers
- Vendor claim: about "50 times" faster and "7.1 times" cheaper than a traditional LLM call [00:06:59] (vendor claim in demo; if used, mark as one vendor's claim)
- Hill-climbing session ran "14 hours" overnight; score rose from about 0.866 to 0.889 [00:09:12-00:09:49] (one team's result; metric not named in talk)
- Tournament re-ranking: "15x speed" [chapter starting 00:10:14]; still under a second with thousands of calls (vendor claim)
- Fraud demo: 60 transactions checked, 4 flagged; later score 4.97 of 5 (demo; not evidence)

## Against the course
- Lesson 8 says some jobs need no model. This talk adds a middle option: a tiny model for judgments. Lesson 8 could mention three tiers. No contradiction.

## Usable material
- Non-code: sorting a million support mails into categories; check empty and overfull buckets.
- Prediction: after a fast judge says "not enough information", what next? (hand to a deeper agent).
- Careful: this is a product demo; numbers come from the vendor and the small model is named by auto-transcript as "Jev".
