# No Memory, No Harness: Why the Database Is the Last Line of Defense — Kay Malcolm, Oracle
- id: jA_x7F8caHI · url: https://www.youtube.com/watch?v=jA_x7F8caHI · date: unknown (not in meta.json) · minutes: 22
- speaker / org: Kay Malcolm, Oracle
- substance: 2 (one good team story; the rest is a database pitch)
- lessons: 16, 33 (the title points to 18 and 52, but the talk says almost nothing on guardrails or credentials)
## Gist
AI made each person on her team faster, but the team did not get faster, because code was shared and the agent's context was not. Her answer is shared memory that tracks which branch and commit each context belongs to. The rest argues that memory should sit in one multi-model database, not four separate ones.

## Ideas the course can use
- A team failure with agents: one site checks in code at 4 a.m. but not the agent's context; the next site gets code with no intent. "Git records the code and not human intent." Context is a work product that needs a handoff like code does. (→ lesson 33, → lesson 16)
- Agent = model plus harness; the model is "a brain in a jar", the harness is "the body", and memory is the "nervous system that carries context". A usable image for the harness. (→ lesson 16)
- Five memory kinds named: short-term (the session), long-term (across sessions), episodic (what happened last time), procedural (steps taken), semantic (facts). (→ lesson 16)
- Scattered stores mean the agent must find the single source of truth, "sometimes it'll get it right, most times it'll get it wrong and it's going to burn up a whole bunch of tokens". A live game with four volunteers (one per store type) shows it. (→ lesson 16)
- Context tied to branch and commit so a teammate picks up the right memory. (→ lesson 33)
- She says the first-party memory file of one chat product "works with one, but ... when you scale past one ... it creates a problem". (→ NEW: memory shared by a team)

## Evidence and numbers
- "git records the code and not human intent" [00:03:15] (a claim; supports shared context as a deliverable).
- "Memory was crucially important to ensure that its agent was able to filter correctly instead of trying to string match" [00:17:49] (she cites a paper from a lab on its in-house data agent; check the source before use).
- "Your harness, your memory. If you don't own your harness, you don't own your memory." [00:17:49] (quote she gives to a named industry figure).

## Against the course
- none found. Lesson 33 puts state in files for one agent. This talk shows the same need across people and sites; the course does not cover a shared note between humans and agents.

## Usable material
- Diagnosis: two teams on two continents; the second team's agent redoes a decision the first team made, because the reason lived only in a chat window. Find the step where the work first went wrong (the handoff that carried code but no context).
- Non-code: a campaign built by two regional teams; one writes a brief for the agent, the other cannot see it.
