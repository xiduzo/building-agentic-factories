# 60% of Our Data PRs Now Merge With No Human Review
- id: MQiojLnK-E0 · url: https://www.youtube.com/watch?v=MQiojLnK-E0 · date: n/a · minutes: about 28
- speaker / org: Chetas Joshi, Robinhood (data platform)
- substance: 5
- lessons: 49, 48 (also 30, 53)
## Gist
Changes to production data pipelines arrive at machine speed, but only a few people know what is safe to merge. Robinhood built a reviewer with three duties and three owners: scripts prove facts, an agent judges what needs context, and people own the calls only they should make. The talk follows one change that passed every check and still would have broken a hidden consumer.
## Ideas the course can use
- Three duties, three owners: prove what a source of truth can prove (script), judge what needs context (agent), own protected calls (person). Do not spend a model on a yes or no fact. (→ lesson 49, 48)
- Registered view versus real world: all checks were green "as far as the scripts can see", but a job nobody registered read the widened column. The check is only as complete as its record. (→ lesson 30, 49)
- The agent must say "none found in the places I searched", never "none exist". Absence of evidence is not an all clear. (→ lesson 30)
- Intent never explains away a finding: if the description says safe and the code says otherwise, the code wins. (→ lesson 48)
- "Flag, never clear": for some classes (access to sensitive data, a change in what data means, an agent that is not confident) the agent may only raise the risk with reasons; a person decides every time. (→ lesson 49, 53)
- Two error kinds: a miss (bad change approved) and a false escalation (fine change sent to a person). A gate that escalates everything moves work, not saves it. Count both. (→ lesson 48, 51)
- Feedback loop: people reply with why they disagree; weekly the on-call turns replies into rules; each miss becomes a new rule. Manual today. (→ lesson 44, 48)
- Merge needs both layers: passing checks and an approving review (agent, or a person after escalation). (→ lesson 49)
- Honest limits: layer 1 and layer 2 run apart and do not see each other's state; the agent cannot call live checks. Proposed fix: one entry point, checks as tools. (→ lesson 49)
## Evidence and numbers
- "About 60% of the data pipeline PRs merged without a human review" [00:23:00 approx.] (fact candidate: share of changes cleared without review; own figures, as of 2026-08-31).
- About 75% less manual review effort; about 132 engineering hours a month saved; incidents tied to these PRs down about 30% [00:23:20 approx.].
- Miss rate about 2%, mostly gaps in rules, not failures of judgment [00:20:50 approx.]. No clean false escalation number.
## Against the course
- None found. It refines lesson 49 (not all merges need a person) and lesson 53 (accountability stays by design for protected calls). Warns that "no human review" means "no human review of the safe class".
## Usable material
- Diagnosis: a column is widened; every registered consumer is fine; a hidden job writes it to a narrow column. Learner finds where the check first missed (the lineage record).
- Second story: columns retagged as sensitive; a reader of the old copy broke. Miss became a rule.
- Prediction: which of three changes may the agent approve alone (type widen, grant on sensitive data, a change in meaning)?
- Non-code: a campaign agent checks facts against a brand register (script), judges tone (agent), a person signs off legal claims.
- Lever: escalation threshold; too low misses bad changes, too high floods people.
