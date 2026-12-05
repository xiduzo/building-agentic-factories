# Proactive Agent Engineering — Sydney Runkle, LangChain
- id: cjiIvQqN5eI · url: https://www.youtube.com/watch?v=cjiIvQqN5eI · date: not in metadata · minutes: 29
- speaker / org: Sydney Runkle, LangChain
- substance: 4
- lessons: 36, 34 (also 16, 19, 46, 58, 52)
## Gist
Agents move from reacting to a prompt to acting on events (a mail arrives) and on schedules, and from single tasks to long goals. Then the scarce resource is human attention: the agent must ask for you only when it matters. The speaker's answer is memory (a seed from past data, feedback from edits and rejections, and outcomes of runs, distilled by a nightly "dreaming" job) plus an interface built for review, placed where people already work. Talk of "attention engineering" as the mirror of context engineering.
## Ideas the course can use
- Reactive vs proactive: proactive agents start from events (a mail, an alert) or from schedules set by the person or by the agent itself. (→ lesson 34, 36, 43)
- From tasks to goals: before, you give the agent work; now the agent gives you work (clarify, approve). Your attention is the limit. (→ lesson 36)
- Context engineering for the human: get the right context to the person at the right time, as we do for the model. (→ lesson 36, 16)
- Four-way grid of when to ping: notify when it matters; do not ping for noise; missed opportunity (the costly one); useful silence. A noisy agent gets ignored. (→ lesson 36, 19)
- Memory signals: a seed from existing data; human feedback (a heavy edit, a rejected draft, even an unsent draft are signals); outcomes (did the mail get a reply?). (→ lesson 16, 58)
- Dreaming: a nightly job reads all conversations and writes preferences to a memory file. First version "way too memory happy": it saved feedback that did not generalise. Balance frequent small updates with a cleanup job. (→ lesson 58, 16)
- Three memory kinds: procedural (skills: how to do a task), semantic (facts in files), episodic (search of past threads). Organisation memory overrides personal memory; personal memory may be edited freely, organisation memory goes through review by the team that owns the domain. (→ lesson 16, 46, 52)
- Review-first interface: bulk review of drafts in one inbox; the agent sits where the person already works; async by default, interrupt only for urgency. (→ lesson 36, 42)
- A looped agent over-optimises the goal it was given, ignoring common sense. Clarify domain rules; "progressive disclosure of autonomy": remove approvals as the agent earns trust. (→ lesson 18, 19, 36)
- Unsolved: permissions for memory in a thread with several people. (→ lesson 52)
## Evidence and numbers
- Timeline claims: coding agents "blew up" in November 2025; personal agents arrived in "August and September of 2026" [00:00:59] (speaker's timeline; opinion).
- One go-to-market agent "used by hundreds of people" [00:23:02] (anecdote).
- No measured results.
## Against the course
- Lesson 58 says self-improvement is unproven; this is a design sketch with a personal anecdote, which fits that framing. Lesson 34 "simplest loop": the talk adds schedule and event triggers around the loop.
## Usable material
- Diagnosis: the agent sends 40 pings a day; the owner mutes them; a real approval is missed. First wrong place: the rule for when to ask.
- Prediction: a person heavily edits drafts; what should the agent store (nothing / each edit / a distilled pattern after many)?
- Non-code: a campaign agent that watches replies to outreach and tunes tone from outcomes, not from clicks on "approve".
- Explanation prompt: why is silence also a signal?
