# The Pipeline Is Dead - Iris ten Teije, Sky Valley Ambient Computing
- id: bRnoEpoK5m4 · url: https://www.youtube.com/watch?v=bRnoEpoK5m4 · date: unknown (not in meta) · minutes: ~18
- speaker / org: Iris ten Teije, co-founder, Sky Valley Ambient Computing (the product is called "Differ" in the talk)
- substance: 3
- lessons: 24, 52, 57, 58 (and the module 10 framing)
## Gist
Build, test and release pipelines exist because a change used to be costly, so software was verified once and frozen for everyone. If a correct change becomes as cheap as running one, a user's own copy can adapt at runtime. The talk is a pitch for "one stem plus bounded divergences per user", and it says the hard part is not generating code but provenance, validation and coordination.
## Ideas the course can use
- A pipeline is a response to a cost: when change is expensive you do it rarely, verify it centrally and freeze it. Cheap change moves the bottleneck from making to verifying. (→ lesson 48, lesson 58)
- Frozen artifact gives reproducibility, previewability, rollback. Per-user variants give these up unless each variant is isolated and reversible. (→ lesson 52)
- Blast radius as design: a bad variant must not corrupt the shared base or reach another user; one divergence can be rolled back with no deploy. (→ lesson 52)
- Three separate questions for any generated change: is it correct, is it desirable (did the metric improve), who may allow it. Correct is not the same as good. (→ lesson 51)
- Developer sets what may never be adapted (auth, payments, required form fields): boundaries as a list the system cannot cross. (→ lesson 18, lesson 21)
- "Don't merge code, merge intent, merge outcome": many versions agree on a goal, not on a commit. (→ lesson 40, with caution)
- Starting with recommendations only is the conservative path; the speaker wants to earn enough trust to remove approval. (→ lesson 19, lesson 49)
## Evidence and numbers
- "One version of your software for everyone ... was the only thing we could afford when producing a change was expensive" [00:02:37] (claim; supports framing of why pipelines exist)
- "Generation ... is the easy 80%" [00:17:46] (speaker's claim, no data)
- "Every divergence is immutable, inspectable, attributable" [00:10:03] (design claim, not measured)
## Against the course
- Lesson 58 treats the self-improving factory as unproven; this talk asserts the opposite with no evidence. Treat as vendor vision. Lesson 49 says gate by consequence; the speaker wants autonomy without approval, so it is a tension in tone, not in fact.
- One CTO objection ("I can barely reason about one AI-generated code base") is worth keeping as a real learner worry.
## Usable material
- CRM example: system sees an investor skip fields and always log intros, then hides fields and adds an intro path. Non-code, easy to draw. Prediction: which changes may the system make alone, which need a person?
- Diagnosis: a variant that is correct but lowers the goal metric; the fault is a missing "desirable" check, not a test.
- Explanation prompt: why did pipelines exist, and what changes if change is cheap?
