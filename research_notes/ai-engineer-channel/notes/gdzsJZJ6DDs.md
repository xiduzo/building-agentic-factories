# Your Financial Agent Needs to Show Its Work - Anirudh Veeraragavan, Fieldguide
- id: gdzsJZJ6DDs · url: https://www.youtube.com/watch?v=gdzsJZJ6DDs · date: unknown · minutes: 13
- speaker / org: Anirudh Veeraragavan, lead security engineer, Fieldguide (audit software)
- substance: 5 (four concrete controls with four small failure cases; non-code)
- lessons: 53, 27, 49, 51
## Gist
In audit the opinion is the product, so a right answer is not enough: an experienced auditor new to the work must be able to follow how the agent decided. He walks a bank reconciliation test through four controls: authorization by object and state, a record of steps that can be replayed, a citation as an identity (document id, version, hash), and a check of the evaluation data itself. When these conditions are met, the agent must stop and ask a person.
## Ideas the course can use
- Test of a good trail: "an experienced auditor new to the work can follow the agent". (→ 53)
- Authorization is not only "may this tool be called" but "may it be called for this object in this state, now". The agent may draft unreviewed rows as itself but may not overwrite what a person reviewed; its output stays a suggestion. (→ 18, 49)
- Execution record: a chain of steps with ids, inputs, outputs, marked deterministic (code) or model; rerun one step, compare old and new runs, find the exact step where they differ. Logs of "fetched, reasoned, answered" cannot do this. (→ 31, 53)
- A citation is an identity, not a string: document id, version, uploader, content hash; this lets you set rules, e.g. only evidence from the bank, not from the client. (→ 27, 53)
- Audit the gold data: reviewed work may be superseded, based on old evidence, or follow an old method. A headline score hides this. (→ 51)
- Escalate on conditions (changing reviewed work, new run disagrees with old, evidence breaks a rule); make escalations easy to check, not easy to approve; too many pings lead to automation bias. (→ 49, 48)
- If skipped: no authorization lets an answer change under the reviewer; no execution record gives the right answer by luck; no provenance leaves a wrong answer with no source; no eval integrity leaves a flattering number. (→ 53)
## Evidence and numbers
- Example case: fraud at a brokerage that claimed "over $200 million" while "only $5 million" was at the bank, over 20 years [00:01:56-00:02:41] (public case; fact candidate with a source).
- Eval example: "97%" score, but of nine misses, "four was because the eval itself was just wrong", and "12 examples" the eval marks "no exception" are now wrong because of rule changes [00:09:06-00:09:55] (an illustration, not real data).
- "80% of the time the agent will do what it needs to do ... 20% of cases the human steps in" [00:10:42] (illustration).
## Against the course
- Nuance for 27 and 51: a reviewed gold set is not truth; add "the reference can be wrong" next to "score hides segments".
- Nuance for 49: reaching the right answer is not enough in a regulated field; show the path.
## Usable material
- Diagnosis A (first-hand style, hypothetical): a reviewer signed off a flagged check as an exception; days later new context arrived, the agent re-ran and rewrote it to "no exception" under the reviewer's name. Agent had permission, evidence and the right answer. First wrong step: the overwrite of reviewed work.
- Diagnosis B: a rerun two years later gives a different answer; logs show only fetch, reason, answer. First wrong step: no per-step record, so no one can find the step that changed.
- Diagnosis C: citation "January bank statement, page 2" points to the wrong account; many files have that name. First wrong step: the citation names a string, not a version.
- Prediction: "97% overall on a reviewed set. What do you check before you trust it?"
- Non-code by design: finance, loan approval, anti-money-laundering alerts (he names credit and AML).
