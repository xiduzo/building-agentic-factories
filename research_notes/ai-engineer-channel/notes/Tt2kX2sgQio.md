# How Kepler Built Verifiable AI for Financial Services — Vinoo Ganesh
- id: Tt2kX2sgQio · url: https://www.youtube.com/watch?v=Tt2kX2sgQio · date: unknown (meta has none) · minutes: 22
- speaker / org: Vinoo Ganesh, CEO, Kepler (finance AI)
- substance: 4
- lessons: 26 (also 27 via the sibling talk dZgA6btnb_s)
## Gist
Models make producing work cheap and checking it hard ("a writing problem became a reading problem"). In finance a number is useless without proof of origin. So the model decides what to fetch and what to compute, and plain tools fetch and compute; every number carries a record of where it came from, and a number that fails a fixed check is removed.
## Ideas the course can use
- Writing became reading: output volume is no longer the bottleneck, trust in output is. (→ lesson 26)
- Split the work: the model reasons and plans; deterministic tools do arithmetic and copying. "The model decides what to compute. It never does the computation itself." (→ lesson 26; → NEW: what the model must never do itself)
- Atomic provenance: the model writes a reference to a number, never the number; a tool writes it; the ledger records source. A number that cannot be checked is stripped out before it reaches a person. (→ lesson 26)
- Citation is an after-the-fact audit; verification is a repeatable check that the value is right. They are two halves: where it came from, and that it is correct. (→ lesson 26)
- Verification checks the output against your organisation's rules, not against truth: two desks can use the same data and the same checks and reach opposite views. (→ lesson 25, 27)
- Derivation chain: record the steps that produced a derived figure (ratio, adjustment) so it can be replayed and rewound. (→ NEW: audit trail as part of the product)
- Models checking models is not this: a fixed process of extract, store, confirm. (→ lesson 30)
- The work product itself becomes the proof when its trail is kept. (→ lesson 26)
## Evidence and numbers
- "It outperformed foundation models, it's 94% [accurate]... a wrong number is still wrong if you're in that unfortunate 6%" [00:10:22] (fact candidate: a tuned extractor at 94% still not usable for money; vendor claim)
- "Evals are not verifiable. You cannot take a non-deterministic LLM and eval your way to something deterministic." [00:01:30 approx] (opinion; contrast lesson 27/51)
- Customers want "the AI analyst", not "the AI portfolio manager" [Q&A] (claim from sales experience)
## Against the course
- Mild tension with lessons 27 and 51 (evals): the speaker says evals cannot make output deterministic. They answer different questions; the course should say evals measure rate, tools guarantee a value.
- Vendor pitch and recruiting; "everything I tell you is inevitable" is opinion.
## Usable material
- Non-code, finance: DCF, fairness opinion, investment memo.
- Diagnosis: a memo shows a wrong revenue figure that the model copied from a table; first error is the model writing the number instead of a reference.
- Prediction: a model extractor is 94% accurate on 50 numbers in a memo; how many wrong? Lever: reduce copy steps by model.
- Analogy: pharmacist checks the prescription; pilot and co-pilot.
