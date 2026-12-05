# Evals in AI: A Deep Dive — Tejas Kumar, IBM
- id: NdrSPm6NCdk · url: https://www.youtube.com/watch?v=NdrSPm6NCdk · date: unknown (not in meta) · minutes: 60
- speaker / org: Tejas Kumar, IBM (watsonx data team)
- substance: 4
- lessons: 27, 51
## Gist
Evals are "fuzzy unit tests": reliability checks for work that is never the same twice. He builds one live. A word check passes nonsense, a judge with no policy fails, and a judge that is given the policy and checked against 30 expert-labelled cases reaches the agreement bar. That agreement becomes a gate in CI. A harness gives protection at run time, evals give it ahead of time.
## Ideas the course can use
- Two pedals: harness (guard at run time) and eval (check ahead of time). Use both. (→ lesson 51)
- An eval set has four parts: cases, expected behaviour (a direction, not an exact string), a judge, and a way to add results into one score. (→ lesson 27, 51)
- Cheapest check first: exact checks on tool calls, then pattern match, then trace checks, then a cheap judge, then a stronger judge. (→ lesson 51)
- Ask one yes/no question about one answer (pointwise), not "which of these two is better" (pairwise). (→ lesson 27)
- Four ways a judge lies: favours first position (swap order to test), favours the agreeable answer, favours its own model family, favours long answers. Use a judge from another family. (→ lesson 27)
- Train the judge: 30 or so cases scored by an expert; hide the scores; compare. Where it disagrees, the usual cause is a knowledge gap (policy), so add context. Only then try a bigger model. (→ lesson 27, NEW: "test the judge")
- Agreement of 80-85% is the target, since humans on a team agree about 80%; 100% is a red flag (overfit or flattery). Gate release on a band, not only a floor. (→ lesson 51)
- Pin the judge model version; keep the case set alive by sampling live traffic and having people score it; the agent and the judge should read the same policy source. (→ lesson 51)
- Red-team and synthetic cases are also just cases in the set. (→ lesson 51)
## Evidence and numbers
- Support bot with extra access in an API let attackers add a recovery email to accounts; "20,225 accounts" [00:07:22] (fact candidate: a real breakage; the speaker names a large social app; check before use, do not name the product in lesson text)
- Pairwise "39% more vulnerable" to attack than pointwise in one study [00:17:24] (weak: study not named; do not use without a source)
- Agreement target "80 to 85%" [00:22:52]; "100%... probably somehow sycophantic" [00:22:57]
## Against the course
- none found. It backs lesson 27's warning that a green check can lie.
## Usable material
- Diagnosis: test "answer contains 'cannot'" passes "you cannot pay for the shipping"; where did the check go wrong (word check stands in for meaning)?
- Return-policy cases (14 days; loyal-customer pressure; "used for a few seconds, too thin") as prediction items: will the judge pass or fail?
- Lever: judge agreement with experts; goal inside 80-90%.
- Non-code: HR vacation requests against policy.
