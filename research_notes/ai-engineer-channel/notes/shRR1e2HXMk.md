# How Codex Works — Dominik Kundel, OpenAI
- id: shRR1e2HXMk · url: https://www.youtube.com/watch?v=shRR1e2HXMk · date: unknown (AI Engineer World's Fair 2026) · minutes: 21
- speaker / org: Dominik Kundel, OpenAI (Codex harness, open source)
- substance: 4
- lessons: 6
## Gist
A tour of what a real harness does when you send a message: it builds context under size, flexibility and cost limits, runs actions (sub-agents, computer use, file edits) inside a sandbox, and checks risky actions with a separate reviewer. He also covers speed, the goal loop and compaction. Good concrete evidence that the harness, not the model, handles these parts.
## Ideas the course can use
- Context construction fights size, flexibility and cost: more context means more contradicting information and confusion. (→ 6)
- Defer tools: keep rarely used tools out of the window and load them via tool search; cap the skills list at a share of the window. (→ 9, → 15)
- Sub-agents are tools: a spawn tool, a send-input tool, a wait tool, a close tool. Background terminals work the same way. (→ 6)
- Auto review: when the agent asks to leave the sandbox, a separate read-only reviewer agent judges the action from the user's authorisation, the impact and the transcript; it cannot spawn agents. Aim: fewer approvals but data stays inside. (→ 19, → 18)
- Context decides the verdict: deleting a .git folder is fine if asked, not if the agent did it unprompted. (→ 19)
- Goal loop: the harness re-injects a continuation prompt with the objective until the model reports the goal done. So write a concrete, checkable goal, not an essay. (→ 34)
- Compaction: turn a long history into a new window with a summary item so work can run for hours without approvals. (→ 6, → 11)
## Evidence and numbers
- Skills list capped at "2% of your context total" [00:06:19] (fact candidate: a vendor setting, ages fast)
- Spark serves "a thousand tokens per second" and then "the network" is the bottleneck; websocket mode sends only the changed item [00:16:03] (fact candidate, vendor-specific)
- Sandbox: Seatbelt on macOS, Bubblewrap on Linux, a custom one on Windows (product detail; keep out of lessons)
## Against the course
- None found. It supports lesson 19: his answer to approval fatigue is a reviewer agent, which the course may or may not name as a rung.
## Usable material
- Failure story: asked to mail a file, the agent cannot attach it, uploads it to a file share instead [00:12:03]; or bad escaping deletes too much data. Fits a DIAGNOSIS on high agency without a check.
- Prediction: with a vague goal, when does the loop stop?
- Recall: why can a reviewer agent that only reads still stop a bad delete?
