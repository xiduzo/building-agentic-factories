# Shipping AI Into 5 Major Banks Without a 12-Month Compliance Wait — Al Chen, Cisco
- id: Bz1HFxQA1o8 · url: https://www.youtube.com/watch?v=Bz1HFxQA1o8 · date: n/a · minutes: 17
- speaker / org: Al Chen, Cisco (speaker's team deploys an observability/eval platform into banks)
- substance: 4
- lessons: 49, 53
## Gist
Production AI in a bank takes about a year; the speaker's team cuts it to weeks by "showing your work": evidence, not assertions. Three pillars: vulnerability remediation with proof, disaster recovery with data-correctness checks, and no leak of sensitive data, including through the judge model's reasoning. Delay comes more from organisation (approvals, GPUs, reviews) than from technology.
## Ideas the course can use
- Show evidence, not "we bumped the version": test whether the exploit still works in the new version, using an agent that writes the exploit, in sandboxes, many trials in parallel. (→ lesson 49, 51)
- A green status says nothing about data now: a backup job that ran is not correct data; check row counts and that replicas converged. (→ lesson 49; diagnosis)
- Data residency is decided by where a backup bucket sits, whether you meant to decide or not; replicate IDs and metadata across regions, keep core records in one. (→ lesson 49)
- The judge leaks: a judge prompt that asks for explanation can un-redact sensitive data even if the UI hides it. Fixes: keep the score, drop the reasoning unless a check says it is clean; or run a second judge on redacted input; cost is another model call. (→ lesson 49, 51)
- Time to production is set by non-technical gates: image approval, GPU sourcing, formal security review, custom gateways, role setup. (→ lesson 49)
- Different customers need different package versions, different scanners and SLAs, so per-customer remediation is a process. (→ lesson 49)
## Evidence and numbers
- "from a year down to a couple weeks" [00:00:30 approx.] (speaker's claim about own work; no data)
## Against the course
- none found
## Usable material
- Diagnosis (strong): backup and restore log says success; data is stale because of a bad disk, bad migration or replication lag. First wrong point: checking the job, not the data.
- Diagnosis: UI redacts customer data but the judge's stored reasoning contains it.
- Diagnosis: scanner says the vulnerability is fixed because the version number moved; the exploit still works.
- Non-code: regulated reporting; evidence pack for an auditor.
