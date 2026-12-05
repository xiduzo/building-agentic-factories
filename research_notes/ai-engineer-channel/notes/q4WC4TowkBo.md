# Teach Your Agent to Prove It's Done — Nick Nisi & Zack Proser, WorkOS
- id: q4WC4TowkBo · url: https://www.youtube.com/watch?v=q4WC4TowkBo · date: not in meta (2026 AI Engineer event) · minutes: 61
- speaker / org: Nick Nisi (engineering manager), Zack Proser (applied AI engineer), WorkOS
- substance: 4
- lessons: 7, 26 (also 24, 25)
## Gist
A workshop on making coding agents prove their own work. The agent's "done" is only a claim. Give each task a goal the agent can check, a command-line tool that checks it the same way every time, and a record of the run, so a failure sends the agent back to fix instead of landing on a human. Built around a small demo app where a form shows "success" but loses the data on reload.

## Ideas the course can use
- UI check passes but the other half is missing: the email showed on the page but was not saved; a reload shows nothing. Verify both halves, not only what the screen shows. (→ lesson 26, diagnosis)
- A vague prompt ("always verify in a browser") leaves much to interpretation; one scripted command that runs many checks is uniform, and its output tells the agent what failed. (→ lesson 26)
- "Status comes from records, not model prose": ask for receipts (screenshots, test results, recordings), not "it passes". (→ lesson 7, 26)
- Give the agent the outcome and a way to know it is there, not the path: over-prescribing can lower performance; constraints can equal freedom. (→ lesson 24, NEW: outcome-driven goals)
- Caution: a successful screenshot is not proof; check the agent ran the real steps, not a shortcut with side effects. (→ lesson 26)
- Exact-match checks break when wording changes; a fast judge model checks meaning against the contract, while the deterministic proof stays. (→ lesson 26/27, check vs judge)
- Good error messages matter more now, because an agent reads the error and self-heals. (→ lesson 26)
- Decompose into small tasks, each with its own definition of done, instead of one giant multi-day session. (→ lesson 7)
- Keep receipts of every run: they become eval data later; a baseline run on every change shows whether changes are safe, better, worse or neutral. (→ NEW: receipts as eval data)
- Central authority for verification: the agent asks a service "am I done?"; a known verifier checks the real artifact (for example the PR exists and merge checks pass) and only then marks the step satisfied. (→ lesson 7)
- Human review order: watch the recording of the flow first, read code only if needed. A separate agent can watch a production rollout and revert. (→ lesson 7, module 9)

## Evidence and numbers
- "If an agent can't verify its own work, nothing else matters" (quoting a post by Lauren Tan) [00:07:38] (fact candidate: verification as the key limit; attributed, not measured)
- "we have people on our team that are 900 PR's a month and no incidents" [00:10:54] (anecdote only; do not use as a fact)
- Opening story: an agent deleting production databases "in 9 seconds" [00:00:29] (anecdote they cite from a tweet; unverified)
- "if you give them the right constraints ... constraints can equal freedom" [00:33:45]

## Against the course
- Lesson 7 and 26 fit well. The talk adds that a check can itself lie (screenshot, judge), which lesson 26 could name. Speakers say they no longer read code; the course promise (design, diagnose, defend) fits this, but "never review code" is their stance, not a rule.

## Usable material
- Diagnosis: waitlist form shows "success", reload shows empty. The first wrong place is the missing save, not the screen.
- Diagnosis: judge says fail because the confirmation text says "your seat is confirmed" while the page state is "waitlisted"; the text breaks the contract.
- Game "saboteur and detective" [00:41:49]: a hidden bug is planted; the detective must name it with proof. Outcomes: named with evidence, claimed works but did not, claimed works and did, blamed a bug that was not there, no evidence.
- Explanation prompt: why is a recording better evidence than "all tests pass"?
