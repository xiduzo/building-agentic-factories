# Dark Factory: OpenClaw Ships Faster Than You Can Read the Diff — Vincent Koc, OpenClaw
- id: pmoDeA3RBZY · url: https://www.youtube.com/watch?v=pmoDeA3RBZY · date: unknown · minutes: 16
- speaker / org: Vincent Koc, core maintainer, OpenClaw (open-source agent project)
- substance: 3
- lessons: 54, 57
## Gist
A maintainer who runs 10 to 20 parallel coding sessions describes working as a factory manager: sessions split into lanes by kind of work, instincts to spot a session that "waffles", a huge refactor held together by over-fitted tests, and the process around skills, a flood of pull requests, and evals. Anecdotal and personal, with little measured evidence.
## Ideas the course can use
- Lanes: split sessions by kind of work (tests, features, bugs, urgent issues); some need no babysitting, some need conversation. (→ 54, → 47)
- Limits move from tokens to compute and the manager's attention to watch the sessions. (→ 47, → 41)
- Spotting a failing worker by how it explains itself: waffling, not making sense. Reaction: end the session, hand the code to someone else, or return days later. Same as managing people who bluff. (→ 36, → 53, → diagnosis)
- A refactor of huge size (about a million lines touched) survived because earlier over-fitted tests still caught breakage: tests that pin existing behavior tell you "somewhat close" when green. (→ 27, → 33)
- Who to say no to: with cheap tokens, saying yes to every feature request bloats the product; they split provider code into plugins owned by their owners. (→ 22, → 54, → NEW: scope of what a factory should accept)
- Duplicate requests as a signal: cluster thousands of pull requests; many people sending the same problem means it is big. (→ 54, → NEW: intake clustering)
- Skills kept like config files: agents read past sessions and improve the skill. (→ 36)
- Evals for the factory: a fake chat service with synthetic and real models to check each channel and provider after a refactor. (→ 51)
- "How do you manage 10 agents?" Answer: as you manage 10 people; soft skills matter: ask what is going on, know when they bluff. (→ 53)
## Evidence and numbers
- "800 commits a day" at peak with "10 to 15 core maintainers all with day jobs" [00:04:20] (speaker claim)
- Close to "3,000 commits per day" for the speaker on one day [00:04:50] (speaker claim; counts are weak evidence of value, he says so in effect)
- The refactor: "2,700 commits", "close to a million lines", "82% of the core code base" [00:08:30] (speaker claim)
- "6,000 PRs" then corrected to "60k" from the room [00:14:40] (loose, do not use)
## Against the course
- He says he uses no plan mode or spec mode and trusts the harness; the course teaches planning and checkpoints. Note it as a counter view from an expert with strong intuition, not as a recommendation for learners.
- His measure is commit volume, which the course (and WorkOS talk HvboD89DyQ8) treats as a poor measure.
## Usable material
- Diagnosis: a refactor "passes" because the tests were written to match the old code; the tests only check that nothing moved. First wrong: no check of intent.
- Diagnosis: one session starts to waffle; the manager keeps it running for hours.
- Prediction: add ten more lanes; what runs out first (attention, compute, tokens)?
- Non-code: a campaign team with lanes by channel and one lane for urgent issues.
