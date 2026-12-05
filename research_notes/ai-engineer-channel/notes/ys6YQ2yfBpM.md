# Your Old Prompts Are Making Claude Worse — Lance Martin, Anthropic
- id: ys6YQ2yfBpM · url: https://www.youtube.com/watch?v=ys6YQ2yfBpM · date: unknown (not in meta) · minutes: 64
- speaker / org: Lance Martin, member of technical staff, Anthropic
- substance: 5 (evidence on prompt rot, cache cost, eval design, overfitting; long Q&A is rich)
- lessons: 3, 12, also 4, 47
## Gist
Many applications sit inside the cost/quality frontier because of small misconfigurations. Four fixes: remove old prompt habits that stronger models no longer need, keep the prefix cacheable, build an eval a model can actually climb, and let a model hill-climb on it with a train/test split. A stronger model at low effort is often cheaper than a weaker one at high effort.
## Ideas the course can use
- Prompts accumulate debt like code: "think step by step", "double-check your work", "be maximally thorough" and contradictory rules cost tokens and can lower quality on newer models, which now get confused by contradictions instead of ignoring one. (→ lesson 12, → lesson 4)
- Cache is a strict prefix match; one changed byte invalidates it. Order: system and tools (all sessions), project memory, session state, then the newest messages. Track hit rate. (→ lesson 3)
- A good eval: score rises with model size, rises with more thinking, has headroom at the top, has low run-to-run variance. Ambiguous cases fake "headroom". (→ NEW: what makes an eval climbable)
- Hill climbing risks overfitting: split train and test, show the climber only train failures, compare both per round; train up and test flat is the warning. (→ NEW: overfitting an eval)
- Cost as a climb target: search model and effort; "stronger model at lower effort" is usually fewer tokens. Start low and dial up. (→ lesson 4, 47)
- Grading open answers: a rubric a human can read, binary good/bad instead of 0-10, several models agree, replicates tight, pairwise comparison when possible. (→ NEW: grading open-ended work)
- Do not build the eval only from one model's failures: they follow that model's "jagged" shape. (→ NEW)
- Brain and hands separate: session log is its own append-only object, so a dead harness or sandbox can be restarted; secrets sit in vaults the model cannot read. (→ lessons on harness, unattended work)
- Production loop: online scoring flags bad traces, they become an offline set, fix, then regression tests. (→ NEW: the eval outer loop)
## Evidence and numbers
- Cache reads priced at about a tenth of base tokens [00:05:54] (fact candidate; speaker says check the pricing page)
- Cache fixes cut cost "by up to 72%" on internal benchmarks with no meaningful change in performance [00:07:55]
- Skill eval rose from 66% [00:15:30]; cost-hill-climb reached about a "90% reduction in cost" with better performance on a synthetic 50-ticket support set [00:17:38]
- Time-horizon of models grew from about "4 minutes" to hours to days [00:19:26]
- Effort is "not a hard cap"; extra-high effort mainly differs on frontier-hard problems [00:51:10-00:51:55]
## Against the course
- Lesson 12 (instruction files are advice): consistent, and adds that old rituals actively hurt newer models. Lesson 4 may say effort trades cost for quality; he says it often does not.
- Note the model names and prices in the talk are time-bound: facts with review dates.
## Usable material
- Diagnosis: a prompt carries "double-check your work" plus "be brief"; first wrong part is the contradictory rules.
- Diagnosis: eval score climbs in training, flat in production; first wrong: no held-out split.
- Prediction: "Move to a stronger model but lower effort: does cost go up or down?"
- Non-code: a finance report graded by a binary rubric and two checkers.
- Recall: why a one-byte change in the prefix costs money.
