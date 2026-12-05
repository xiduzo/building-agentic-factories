# Mission-Critical Evals at Scale (Learnings from 100k medical decisions)
- id: cZ5ZJy19KMo · url: https://www.youtube.com/watch?v=cZ5ZJy19KMo · date: unknown (2025) · minutes: 12
- speaker / org: Christopher Lovejoy (doctor turned engineer), Anterior (insurance prior authorisation)
- substance: 5
- lessons: 51, 49
## Gist
At a scale of 100,000 medical decisions a day, human review of every case or a fixed share cannot keep up, and offline test sets only catch edge cases after customers have met them. Anterior built a real-time, reference-free check (a model judge plus confidence estimates) that scores every output before a human has reviewed it. The scores pick which cases humans look at first, and humans in turn validate the checker.
## Ideas the course can use
- A subtle error: the draft said a scan was "suspicious for multiple sclerosis" when the patient already had a confirmed diagnosis. To a doctor "suspicious" implies not yet confirmed, so the answer was wrong though it looked fine. One in a thousand or ten thousand cases is many mistakes per day at scale. (→ lesson 51)
- Review maths does not scale: review half of 1,000 a day needs 5 reviewers; the same ratio at 10,000 needs 50; at 100,000 even 5% needs 50 clinicians. Two questions: which cases to review, and how did we do on the rest? (→ lesson 49; lesson 51)
- Reference-free (label-free) evaluation: score before the true outcome is known, with a judge and logic-based confidence. Output confidence from high to "actively think this is wrong", thresholded into a predicted correct answer. (→ lesson 51; → NEW: reference-free evals)
- Use scores to estimate performance on all cases in real time, to compute alignment with humans on the reviewed subset, and to prioritise review using risk factors (cost of the procedure, bias risk, past error rate). "Validating the validator." (→ lesson 49; lesson 51)
- Put the check in the pipeline: confident answers go to the customer; others go to a stronger model pipeline, an on-call clinician or the customer's own review queue. (→ lesson 49)
- Reviewers write a critique ("why wrong") which becomes a ground truth for offline sets; offline sets segmented by customer, condition, hard cases. "Relying only on offline evals is playing with fire." (→ lesson 51)
- Quality over quantity of reviewers; build review tooling that shows record and guideline without scrolling. (→ lesson 49)
## Evidence and numbers
- "50 million American lives" covered by customers; "over 100,000 cases every day" [00:00:00-00:02:00] (fact candidates, vendor-reported)
- A competitor "hired over 800 nurses" for review; Anterior uses "less than 10 clinical experts" [~00:09:00] (vendor claim)
- "F1 score of nearly 96% in a recent study" [~00:10:00] (self-reported; needs source)
## Against the course
- none found. Nuance: strengthens lesson 49 (human review is a scarce resource, so route by risk).
## Usable material
- DIAGNOSIS: an answer that reads well but misuses a domain word ("suspicious" vs "confirmed"). First wrong part: the generated answer; no check caught it because the check had no domain nuance.
- Lever: share of cases reviewed vs reviewers needed, as volume grows.
- Non-code: insurance, medicine.
