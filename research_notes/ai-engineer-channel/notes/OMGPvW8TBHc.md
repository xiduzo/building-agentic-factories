# Fuzzing in the GenAI Era — Leonard Tang, Haize Labs
- id: OMGPvW8TBHc · url: https://www.youtube.com/watch?v=OMGPvW8TBHc · date: 2025-12 (approx; says "2025") · minutes: 19
- speaker / org: Leonard Tang, Haize Labs (testing start-up)
- substance: 4 (a clear account of why fixed test sets mislead, and why the judge needs its own tests)
- lessons: 20, 31, 51
## Gist
A fixed set of questions with expected answers shows only how a system does on those questions. AI systems are brittle: two similar inputs give very different outputs. So they search for failures at scale ("hazing"): generate many inputs, score the outputs with a judge, use the scores to guide the next round, stop when the search budget runs out. A judge model is itself unreliable, so it needs work.
## Ideas the course can use
- Brittleness, not randomness, is the problem: even at temperature zero, a slight change in wording can flip the result. (→ 31, 51)
- A fixed golden set has two limits: coverage (you only know quality on those points), and a weak measure of "good" (exact match, classifier, model-as-judge each have quirks). (→ 51)
- Search loop: send stimuli, score outputs, use the score to choose the next stimuli; if nothing is found after the budget is spent, you are "ready". Two kinds: variants of normal user inputs, and adversarial ones. (→ 20, 51)
- Judge faults: hallucinates, unstable, uncalibrated ("what is a one to a model versus to a person"), order bias (swap two answers and the verdict changes), sensitive to rubric wording. "How do you QA the judge itself?" (→ 51, NEW: judge drift)
- Better judging: split the judge into several steps (propose test criteria per item, critique, self-check, combine; debate between weaker models; ensembles). One such judge built on a small model beat larger reasoning models at lower cost in their test. (→ 51)
- Search space is too large to brute force (a 128,000-token vocabulary per position), so treat it as guided optimisation. (→ 20)
## Evidence and numbers
- A bank's loan-calculator assistant had an 18-line code of conduct; the attack search found injections and corner cases the code missed; they patched and could ship [00:16:15] (vendor story; no numbers).
- A voice debt-collection agent test that took a team "3 months" took "5 minutes" on the platform (audio noise variations) [00:17:01] (vendor claim).
- "38% increase in ground truth human agreements" for a rubric-fanout judge versus an internal ops team [00:17:01] (vendor claim).
## Against the course
- Nuance for lesson 51 if it relies on a golden set plus a judge: the judge needs its own checks, and the set needs probing around its points. Consistent with the Hinge talk (YXEqC05WEI0: "verify the scorer").
## Usable material
- Diagnosis: an assistant scores 100% on the golden set and fails with a user who adds a polite story before the question; first wrong step: the test set had no neighbours of its points.
- Diagnosis: a judge prefers whichever answer is shown first; first wrong step: no check of the judge for order.
- Prediction: swap the order of two answers shown to a judge; what happens to the verdict?
- Non-code: a loan or HR assistant tested with many reworded versions of the same question.
