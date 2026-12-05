# Your Code Has Bugs. Lean4 Has Proofs: Formal Verification for Engineers — Varun Pant, AWS
- id: lRa9sPaMyy4 · url: https://www.youtube.com/watch?v=lRa9sPaMyy4 · date: unknown (meta has none) · minutes: 10
- speaker / org: Varun Pant, AWS (formal verification products)
- substance: 3
- lessons: 26 (also 25)
## Gist
Tests, a model judge and human review all fail to say "correct for every input". A formal proof does. Humans write and check the specification, machines write the code and the proof, and a small independent checker accepts or rejects the proof.
## Ideas the course can use
- Split of ownership: humans own the spec ("what correct means"), machines own code and proof; the spec is upstream and must be validated by a human or by tests on sample inputs, because everything below it depends on it. (→ lesson 25)
- A verifier is the strongest pass or fail: it covers all inputs, not some. Rank checks by strength: model judge (probabilistic), tests (some inputs), proof (all inputs). (→ lesson 26)
- A small trusted checker that is separate from the maker: you only trust the checker, and several independent checkers can exist. Same shape as "the maker does not grade itself". (→ lesson 26)
- Production code can differ from the model of it: run both on random inputs every night and ship only when they agree (differential testing). A cheap way to tie a spec to real code. (→ lesson 26)
- Checking the formalised spec is the key step when AI turns plain language into a formal spec: a wrong spec yields a proven wrong thing. (→ lesson 25)
- Pre and post conditions: what must be true before and after a step; enforced by a checker, absent at run time. (→ NEW: contracts between factory steps)
## Evidence and numbers
- "32,000 lines of proof" for an AI rewrite of a compression library over about a week [00:05:51] (fact candidate: scale of machine-written proof; speaker's example)
- "about 100 million differential random tests run nightly. No version ships until this is satisfied" [00:06:50] (fact candidate: a gate on release for an authorization language)
- Spoken line "Human code review doesn't scale to match agent speed" [00:00:20 approx] (claim, not data)
## Against the course
- None found. It sharpens lesson 26: "pass or fail" can be a proof; most work has no such checker, which lesson 27 covers.
## Usable material
- Prediction: given model judge, tests, proof, which can promise "for all inputs"? Order them.
- Explanation prompt: why must a human check the spec before the machine proves the code?
- Non-code: a policy rule "a forbid always beats a permit" stated once and checked on every request. Chess analogy (tactics as moves, kernel as referee) is the speaker's own.
