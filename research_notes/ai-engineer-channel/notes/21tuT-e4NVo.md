# What AI Coding Leaders Do Differently - Martin Harrysson, Shilpa Khatana & Prakhar Dixit, McKinsey
- id: 21tuT-e4NVo · url: https://www.youtube.com/watch?v=21tuT-e4NVo · date: unknown · minutes: 20
- speaker / org: Martin Harrysson, Shilpa Khatana, Prakhar Dixit, McKinsey
- substance: 3 (consultants' cross-client patterns; claims without detail)
- lessons: 53, 48
## Gist
Across large clients, most still report small gains, but roughly the top 20 to 25% see end-to-end gains of 2x. The leaders redesign the flow (one to two day loops instead of two-week sprints), shrink teams to pods of two to four with merged roles, curate shared context and skills, and put effort into change management. Review skill and quality get a special warning: faster code can mean more defects.
## Ideas the course can use
- Adding tools to the old process does not work; redesign the flow: agents run the night shift, humans validate, rerun. Humans leave a review point once the loop is trusted. (→ 54, 49)
- Standardised artifacts (requirement documents, specs) with templates, so loops can read them in large organisations that store context in many ways. (→ 42, 46)
- Pods of two to four with merged roles: product roles move toward a "definer", developer and test toward a "builder". (→ 53, 55)
- Bottleneck moves: build and test compress; the upfront requirement work and the downstream release become the limits; also "sideways" rules from risk, compliance, design (his bank example: colour rules so a colour-blind person can use a button). Encode those into agents. (→ 48, 49)
- Curate skills: one client found "1,700 skills" for writing a requirements document, which caused paralysis. A few matter. (→ 46)
- Use golden examples to show what good looks like, not the average of the codebase; give the same standards at each checkpoint, not only at the end gate. (→ 44, 51)
- Quality per developer and per pull request is trending down in the data they see; review skill needs equal training. (→ 48)
- Knowledge held by experts of 20 years must be written down for agents. (→ 53)
- Measure value: some clients use AI to score the value of the work so tokens go to what matters. (→ 47)
## Evidence and numbers
- "top 20, 25% of companies ... real 2x end-to-end improvements" from a survey of "a few hundred" clients [00:02:30] (consultancy survey, unpublished here; fact candidate with source).
- "pods of two to four" [00:07:24] (observation).
- "1,700 skills you can download just for that one task" [00:11:19] (anecdote).
- Halving pod size and doubling team count as "a cheat code in the near term" [00:17:48] (their view).
## Against the course
- Nuance for lesson 48: the speakers say quality "is going down" per developer and per pull request, in the data they see, but show no numbers. Use with the caution that it is a claim.
- Nuance for 53: roles merge into "definer" and "builder"; the course keeps named owners per lane. Not a conflict.
## Usable material
- Non-code: bank design rules (colour contrast) encoded as checks the agent must pass before release.
- Prediction: "Build and test get twice as fast. Where does the queue move?"
- No first-hand failure story.
