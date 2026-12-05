# You Can't Prompt the Room: The Last Skill AI Won't Replace - Balázs Horváth, VisualLabs
- id: 6bmM45jkMDY · url: https://www.youtube.com/watch?v=6bmM45jkMDY · date: unknown (not in meta) · minutes: ~15
- speaker / org: Balázs Horváth, founder, VisualLabs (business analysis and consulting)
- substance: 3
- lessons: 25, 42, 47, 49, 51
## Gist
When code is cheap, the costly part is deciding what to build, and that needs people: stakeholders in a room, real requirements. The speaker proposes old analyst tools (story maps, user stories, four questions, "value, architecture, design") as the input to agents, and measures success by repeat use, not features shipped.
## Ideas the course can use
- The bottleneck moves upstream: effort goes into choosing and specifying work, not making it. (→ lesson 25, lesson 42)
- Four questions before any agent build: whose problem is it, what does winning look like for them, what would make them refuse to use it, would it change a decision. Simple enough for a learner to apply to a report or campaign. (→ lesson 25, lesson 55, lesson 56)
- A story map (steps of the process, stories under each step, first release = a thin slice) gives an agent a coherent set of tasks. Acceptance criteria give test cases. (→ lesson 25, lesson 43)
- User-story form (persona, need, reason) works well because models saw it often in training; the speaker's claim, not tested in the talk. (→ lesson 25)
- Keep this analysis as a markdown file in the repository so the agent reads it. (→ lesson 12, lesson 16)
- Models tend to give "the most common answer"; asking for better needs human insight on the problem (Ford quote). (→ lesson 2 for caution)
- Wrong-thing patterns: fast shipping with poor adoption; new features tried once, never reused; the demo is the deliverable; a spec with no real user testers. (→ lesson 51, lesson 57)
- Measure frequency of repeat use, not time on site; count "features used more than twice", not features shipped. (→ lesson 47 cost per accepted result)
## Evidence and numbers
- Internal hackathon: "21 agent ideas and 17 of those were abandoned" because no business value, no data access, or no sense [~00:01:00] (fact candidate: most ideas fail the value test; one firm, small sample)
- No other measured claims.
## Against the course
- Lesson 25 asks for a spec an agent can build from; this talk adds that a spec is only as good as the discovery behind it. Nuance, not contradiction. No tests of user-story format were shown.
## Usable material
- Diagnosis: a factory ships many features and none is reused; the first wrong place is the request or spec, not the build station.
- Prediction: which metric warns early that the factory builds the wrong thing: features shipped, hours on site, or share of features used twice?
- Explanation prompt: why can you not prompt the room?
- Non-code: support-desk story map (contact, triage, resolve, close).
