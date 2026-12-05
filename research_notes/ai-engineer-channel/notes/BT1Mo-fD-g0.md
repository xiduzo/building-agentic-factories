# Your Coding Agent Can't Undo Its Own Mistakes - Tanmay Sah & Dolly Sah
- id: BT1Mo-fD-g0 · url: https://www.youtube.com/watch?v=BT1Mo-fD-g0 · date: unknown (AI Engineer, 2026) · minutes: 17
- speaker / org: Tanmay Sah and Dolly Sah (research project "Undo Bench" / "Evo Undo")
- substance: 4
- lessons: 23, 21, 24, 45
## Gist
A task that succeeds is not a task that can be undone. Git restores files, but agents also change runtime settings, tools and outside systems. The talk measures how often agents recover from an injected failure and shows that recovery needs two things: exact knowledge of the old state and an undo operation that can express the reversal.
## Ideas the course can use
- A timeout means "no answer arrived", not "it failed". The agent retries and now has two tickets. Teach: tell a failed answer apart from a failed action. (→ 45, → 23)
- Recovery depends on when the failure hit: before the change (retry is safe), during (look at the state first), after (it may have committed; a retry duplicates). (→ 45, → 23)
- "Git revert" covers files only. Undo must match the kind of effect: file, setting, outside call. (→ 23)
- Capture a witness of the old value before the change (timeout was 30), so undo knows what to restore and a separate check can verify it. (→ 23)
- An agent that edits its own harness can get more capable and less recoverable. Admit a harness change only if it improves the work and can be undone. (→ 24, → 58)
- Decision rule: nothing changed, retry; old state known, restore; already committed outside, run a compensating action; cannot verify safety, stop and ask a person. (→ 21, → 36)
- Prompting the agent to "fix the undo" did not work; the missing piece was information and a richer undo operation, not reasoning. (→ 24)
## Evidence and numbers
- "84% success rate" in normal runs; "only 47% of the normally successful trials recovered" under injected failure; 2,880 paired trials [00:01:05] (fact candidate: success does not predict recovery; denominators differ, as the speaker says)
- "naive retries produced duplicate effects in 54% of these kind of trials" [00:03:27] (fact candidate: retry after a lost acknowledgement duplicates the effect)
- 600 harness-change tasks; 478 improved capability; 197 of those had recovery defects, about 42% [00:06:50] (fact candidate: improvements that cannot be undone)
- Precise state info: recovery from 0 to 38 of 48; richer undo language: 0 to 142 of 143; extended language recovered 180 of 197, about 92% [00:07:54 to 00:10:02]
## Against the course
- Lesson 23 (checkpoints): a checkpoint is not enough for outside effects. Worth saying that file checkpoints do not undo a sent message or a created ticket.
## Usable material
- Diagnosis: the agent created ticket 781, the acknowledgement was lost, the agent retried. First wrong step: the retry without checking whether the first call committed.
- Non-code: an agent sends a customer email, the send call times out, the agent sends again. Same failure.
- Prediction: after which phase is a retry safe? Options: before, during, after the change.
- Research-project talk; numbers are the authors' own benchmark.
