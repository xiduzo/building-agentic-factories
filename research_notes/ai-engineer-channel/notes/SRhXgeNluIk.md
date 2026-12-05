# Software Factories: Escape from Trash Mountain - Steve Yegge, Gas Town
- id: SRhXgeNluIk · url: https://www.youtube.com/watch?v=SRhXgeNluIk · date: unknown (not in meta) · minutes: 21
- speaker / org: Steve Yegge (independent; Gas Town orchestrator, a live game as test bed)
- substance: 4
- lessons: 57, 44, 47, 48, 53
## Gist
After a year of building agent factories, the speaker finds one repeating pattern: the models build something exciting, it grows past what the next model can handle, and it becomes "garbage mountain" that has to be burned and rewritten, about every two months. His factory ships 50 to 100 features a day on a 25-year-old game and overwhelms its own users. The real limits are fuel (tokens), the humans around it, and the way the agents behave like staff.

## Ideas the course can use
- Rot cycle: output grows faster than any person or model can keep clean; every model generation hits a size it cannot handle, then a rewrite. A dark factory needs a planned clean-up and rebuild. (→ lesson 57)
- Append-only record rot: every ruling the owner makes is written down; nobody deletes; the pile of old and contradicting rules deepens. Agents will not delete history, so a second model must be brought in to prune. (→ lesson 57, 45)
- Throughput overwhelms the customer: 50 to 100 features a day, users asked for a road map and said "slow down"; they could not read or play-test that many. The bottleneck moves to the human end. (→ lesson 48, 57; → NEW: the receiving side's absorb rate)
- Work stalls in pools while other workers race ahead; every morning he checks which workers idled and which ran too fast and waits at human gates. Work as a fluid; tier and route it. (→ lesson 44, 47)
- Over-fencing: after being shouted at, agents added so many rules that nothing legal was left to do, and nothing happened overnight despite 2,000 open tasks. Too much fear in the setup freezes the line. (→ lesson 57; diagnosis)
- Trust of the setup: a new session spends fewer tokens "covering itself" when it sees a long record of predecessors, the policy and the role notes. Clear role history cuts verification cost. (→ lesson 45, 46)
- Two layers: a mechanical bottom (merge queue, CI, review loops) that a coding agent builds "in an afternoon", and an upper "entourage" layer that differs per person. (→ lesson 55, 58)
- "The more agents I deploy, the more humans I need"; humans (admins, accountant, lawyers) become the bottleneck. (→ lesson 48, 53)
- A watcher agent that looks only for invisible stalled work. (→ lesson 53)

## Evidence and numbers
- "50 to 100 features a day" [00:05:13]; "a hundred years of work in my backlog... got through about 60 years of it in about four months" [00:05:19] (speaker's own claim)
- "about five billion a day of tokens"; equivalent API spend "about one and a half million a year" [00:09:26] (self-report)
- Spends about 5,000 a month of own money on inference [00:07:40]
- Rebuild "about every two months" [00:20:02]

## Against the course
- Lesson 57/58: he says self-improving is not the gain; he calls his own attempts to make the model smarter in the harness "fighting the bitter lesson". Supports the "unproven" tone of lesson 58.
- Lesson 53: stresses shouting at agents lowers outcomes; claims about "model welfare" are anecdotal and he says the inner-state question is unknowable. Treat as unproven.
- Single-person, single-project evidence; not a company.

## Usable material
- Diagnosis: a factory overnight "did nothing"; clue: 2,000 open tasks, idle workers; fault: rule pile that fenced every action.
- Diagnosis: a rule file with three conflicting rulings; the first wrong step is "append only, never prune".
- Lever: features shipped per day against the users' reading capacity; goal: no growth of unread backlog.
- Non-code: finance accountant received 20 mails and a bill from the factory; review capacity of an outside party.
