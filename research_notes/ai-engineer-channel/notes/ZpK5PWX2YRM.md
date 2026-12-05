# Should AI Engineers Still Read Code in 2026? The Z/L Continuum — Alex Volkov, ThursdAI
- id: ZpK5PWX2YRM · url: https://www.youtube.com/watch?v=ZpK5PWX2YRM · date: n/a · minutes: 21
- speaker / org: Alex Volkov, host of ThursdAI podcast (also Weights & Biases / CoreWeave)
- substance: 4
- lessons: 48
## Gist
Two conference speakers disagree: one says code is free and humans need not read it, the other says read every line of critical code. The speaker first framed this as a line between people, then corrects himself: it is a line between tasks. The question is "what proof does this change need?" He offers a routing table from change type to proof.
## Ideas the course can use
- Wrong question: "should I read code?" Better: "what proof does this specific change need?" The same engineer sits at both ends depending on the task. (→ lesson 48)
- Routing table: read every line for auth, money movement, permissions, irreversible data; split big changes into atomic PRs (agents are good at this); verify with traces, evals, shadow mode; separate the writer from the checker; engineer rails, observability, rollback. (→ lesson 48)
- "Read spends your attention once, engineer makes the system remember": a mistake caught in review becomes a lint rule, doc or reviewer rule. (→ lesson 48, 51)
- Separation: same agent writes code and tests = marking your own exam. (→ lesson 30, 48)
- Loops that grade their own work "hide the review, not remove it". (→ lesson 48; a loop lesson)
- Capability drift: the layer humans check moves up (output, then task direction, then loops); proof is never removed. (→ lesson 48)
- Review as the Amdahl bottleneck: speed up one stage and the next one blocks. (→ lesson 48)
## Evidence and numbers
- Faros 2026 survey, 22,000 engineers: 31% more PRs merged with no review; 242% more incidents per PR; bugs per developer up six times (as the speaker cites) [00:09:10, 00:10:49, 00:10:57] (fact candidates, cited)
- "80% of Anthropic's code is AI written" (stated as months old) [approx. start of talk]; GitHub on track for 14x the commits of last year (speaker's claim)
- Quote from a google engineer: relying only on automated loops to fix bugs leads to "a downward spiral".
## Against the course
- Directly contradicts any lesson or voice that says "humans need not read code". Also nuances "full autonomy" lessons: proof routing replaces blanket review or blanket trust.
## Usable material
- Failure: team ships huge volume; incidents per PR rise; no-review merges. Diagnosis: first wrong point is merge without proof matched to risk.
- Prediction: sort five changes (typo, login, report layout, refund logic, test data) by proof needed.
- Non-code: finance report with payments figures needs line-by-line check; a slide's colours do not.
- Caution: speaker names unreleased-model claims from talks; do not copy as fact.
