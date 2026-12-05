# Rethinking Claude Code Best Practices — Lydia Hallie, Anthropic
- id: vlfCjWuv4es · url: https://www.youtube.com/watch?v=vlfCjWuv4es · date: n/a (not in meta) · minutes: 17
- speaker / org: Lydia Hallie, Anthropic (Claude Code team)
- substance: 4
- lessons: 12, 13, 18, 19, 21, 22, 23, 48
## Gist
As models improve, the human steps out of the loop, and each thing the human did must be taken over by the model, the harness or the environment. Her sequence: the model steers, auto-approval replaces manual approval, deny rules and a sandbox keep it safe, tests and hooks verify, CI checks every pull request, and an orchestrator session starts the work. Old best practices did not vanish; they moved.
## Ideas the course can use
- "Everywhere we step out of the loop, something else has to take over": model, harness or environment. A clean frame for who does what in a factory. (→ lesson 18, → lesson 46)
- Instruction file holds only what the agent cannot see from the work: a legacy dependency not named in the code. Capital-letter rules like "IMPORTANT" and "NEVER" used to help a weaker model and can now push a stronger one off track. (→ lesson 12)
- A prompt audit command checks which instructions a newer model no longer needs. (→ lesson 12, → lesson 13)
- Auto-approval uses a separate classifier; it trusts only the project folder and repo by default, so a push to another repo is blocked until you list trusted places in plain words. (→ lesson 19, → lesson 21)
- Test for a hard rule: "if it gets this wrong once, can I take it back?" Reversible edits stay with the model; deleting uncommitted work or reading a secret becomes a deny rule. (→ lesson 18, → lesson 21)
- Permissions decide whether a call runs, not what the running code can reach. A normal test command runs dependency code that could read secrets. The fix is the environment: a sandbox with file and host limits, enforced by the operating system, and best a fresh remote machine with no secrets on it. Secrets go in as a network secret the model never sees. (→ lesson 22, → lesson 20)
- Disposable machine, but what leaves it (a pushed commit, a connector message) does not come back. (→ lesson 22)
- Same prompt, three plausible results (old API kept, only new logins moved, everyone logged out): set pass/fail checkpoints and review those, not the whole change. (→ lesson 28, → lesson 48)
- Hooks for checks that must run; a prompt is no guarantee. A failing check must exit with code 2 to send the agent back; code 1 lets the task finish anyway. (→ lesson 23, → NEW: a check that does not block)
- Review by a fresh session with fresh context, plus agents that double-check each finding; human review scales with risk (docs: none, normal: one, risky: two). (→ lesson 48, → lesson 29)
- Orchestrator splits work and judges what returns; a thinking model for the orchestrator, a doing model for the threads. (→ lesson 37)
## Evidence and numbers
- "only about 14% of people caught a clearly dangerous command. Auto mode blocked 89%" and "about one in 10 still went through" [00:05:46] (fact candidate: human approval is a weak guard; a vendor study, name and date needed)
- "2,500 changes a day in May to more than 30,000 a day in September" [00:01:46] (vendor claim, one company)
- Review tiers [00:15:03] (one team's practice, not a rule)
## Against the course
- Lesson 12 says instruction files are advice: agrees, and adds "keep less". Lesson 19 on approval fatigue gains a number (14% against 89%).
- Product-specific; model names stay out of lessons.
## Usable material
- Diagnosis: a test script that "passes the approval" and sends a secret file to an outside host. Find the step where only the tool call was checked.
- Prediction: which of three actions needs a deny rule (edit a file, delete uncommitted work, read a secret)?
- Explanation prompt: why does the same prompt give three different "done" results, and what check catches each?
