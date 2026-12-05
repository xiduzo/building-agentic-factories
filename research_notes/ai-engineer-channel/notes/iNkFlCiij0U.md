# The Art & Science of Benchmarking Agents — Vincent Chen, Snorkel AI
- id: iNkFlCiij0U · url: https://www.youtube.com/watch?v=iNkFlCiij0U · date: unknown · minutes: 23
- speaker / org: Vincent Chen, Snorkel AI (research fellow, co-founder)
- substance: 3 (a good checklist for building a test set; most of it is aimed at benchmark authors)
- lessons: 31, 51
## Gist
From reviewing over 120 applications for a benchmark grant, he lists what makes a measuring stick sound: each task is checked by experts, tasks are spread over a plan of the domain, there is headroom, and the score covers more than accuracy. Then he lists what makes a benchmark shape a field: a thesis, a road map and ease of use. He says our ability to measure agents lags behind what they can do, which is why firms hesitate to deploy them.
## Ideas the course can use
- The measurement gap: capability grows faster than our ability to measure it, so high-stakes users hesitate. (→ 31)
- Task quality: a task needs a clear instruction, a verifiable answer, expert check; one well-known set had several reviewers and adjudicators and made each task solvable by other experts. (→ 31)
- Spread tasks by a plan (taxonomy) of the work, on purpose, including rare cases that matter more (in self-driving: yellow lights, pedestrians, motorcyclists). (→ 31)
- Headroom: if scores saturate, the test no longer separates models. (→ 31)
- Score more than accuracy: cost, delay, steps, tool use. A tool-use benchmark counts an agent that books the right flight but breaks the fare-class rule as a fail. (→ 31, → 49)
- Next benchmarks need more complex environments (org policies, chat context, flaky tools, human reviewers who hold knowledge in their heads), longer autonomy horizons, and richer outputs: reports and strategy, where "what is verifiable about a good recommendation" is hard. (→ 31, → 2)
- Trustworthy output includes saying "I am not sure, I need more information". (→ 27)
- Long-horizon failure: a customer agent loses context from weeks ago, specs change, reorgs shift priorities. (→ 24)
## Evidence and numbers
- "$3 million" benchmark grants; "over 120 applications" [00:04:12] (vendor facts; low value for the course)
- A new puzzle-style benchmark launched with frontier models "under 1%" [00:10:35] (check)
## Against the course
- none found.
## Usable material
- Explanation prompt: list three properties a good test for your own factory needs (expert-checked tasks, rare cases included, a score for policy breaks).
- Non-code: a test for a campaign agent: what is "verifiable" about a good brief?
- Diagnosis: weak; no failure story, but the flight-booking example (right flight, rule broken) can be used as a clue about an eval that ignores policy.
