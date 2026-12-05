# Ralph Loops: Build Dumb AI Loops That Ship — Chris Parsons, Cherrypick
- id: 2TLXsxkz0zI · url: https://www.youtube.com/watch?v=2TLXsxkz0zI · date: not in metadata · minutes: 104
- speaker / org: Chris Parsons, CTO and consultant, Cherrypick (workshop with long audience Q&A)
- substance: 4
- lessons: 34 (also 26, 28, 29, 30, 36, 37, 47, 52, 54)
## Gist
A two-hour workshop. The speaker replaced a brittle visual workflow (a newsletter) with one skill run in a loop, then shows a "Ralph loop": run the same prompt again and again, each time "pick the next most important ticket", with fresh context. A loop needs a way to tell good from bad, a stop rule, and a human at the irreversible step. The Q&A is the richest part: shared review, sandboxing, bottlenecks, and how much a person should still do.
## Ideas the course can use
- Early on the repeat caught what the agent missed; newer models notice they are done. Its main use now is a pass over a pile of work, not re-doing one task. (→ lesson 34)
- Let the agent pick the next ticket from the pile; do not hand-build a dependency graph. His own attempt (a full plan, six or seven parallel agents) failed: two agents each built the shared ticket. He calls it a re-creation of waterfall. (→ lesson 29, 35, 37, 38)
- The loop's real design is the skill file: role ("one engineer on a relay team"), one change then stop, ticket format, recovery states (dirty tree and passing tests: probably done; failing: probably mid-flight, discard). It grows over time. (→ lesson 34, 25, 45)
- Same-window checking "pats itself on the back"; a sub-agent with little context finds more. Throw away context and look again for a contrary view. (→ lesson 30)
- Where AI writes both tests and code, the failure is a misunderstood feature that passes. Give the loop a feedback source it cannot fake: screenshots, end-to-end checks. (→ lesson 26, 28)
- Rule for what a loop may do: "is this reversible without embarrassment to me?" Drafts yes; sending email, posting no. Stop when out of context or an irreversible step is next, then write the status. (→ lesson 19, 36, 18)
- The lethal trifecta: untrusted input, internet access, and secret data in one place. Keep them apart; separate keys for the agent so the audit trail is clear. (→ lesson 52, 22)
- Bottleneck: the person (specify, review), not the agent count. Teams that add agents but keep a monthly release go slower. Fix the one bottleneck, then the next. (→ lesson 47, 37, 56)
- Person decides which work to keep for himself and what to hand off; a person must still close each project to avoid "cognitive debt". (→ lesson 54, 55)
## Evidence and numbers
- "They last about 3 days, so you do have to keep refreshing" a looping session [00:45:32] (tool detail; date-sensitive).
- UI click-through checks "work 50% of the time in my experience" [01:44:07] (anecdote).
- No measured results; he admits he has no blind test of whether skill changes help [01:25:36].
## Against the course
- Lesson 34: supports the bare loop but says its power comes from the prompt file and feedback, not the loop. Lesson 37: he says parallelism is premature for most people. Lesson 29: he distrusts big up-front specs ("fossilise" a method).
## Usable material
- Diagnosis: seven agents, a dependency plan, two build the same shared ticket. First wrong: no claim step on tickets.
- Prediction: a team adds 10 agents but releases monthly; throughput goes up, same, down?
- Non-code: a weekly newsletter skill with a "simulated audience" of personas as reviewers.
- Explanation prompt: why is "reversible without embarrassment" a better stop rule than "when finished"?
