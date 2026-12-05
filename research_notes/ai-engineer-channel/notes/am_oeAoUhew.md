# Harness Engineering: How to Build Software When Humans Steer, Agents Execute — Ryan Lopopolo, OpenAI
- id: am_oeAoUhew · url: https://www.youtube.com/watch?v=am_oeAoUhew · date: unknown (meta empty) · minutes: 46 (keynote about 18 min, then Q&A)
- speaker / org: Ryan Lopopolo, member of technical staff, OpenAI
- substance: 5 (a practiced operator describes a feedback loop from review comment to durable guardrail)
- lessons: 46, 54, 55 (also 48 review, 47 cost)
## Gist
For nine months his team built only with agents and banned editors. His thesis: code is cheap, so the scarce things are human time, human and model attention, and context. The job becomes writing down what "good" looks like and turning every repeated review comment into something the agent meets automatically, so the human leaves the loop.
## Ideas the course can use
- Scarce resources are human time, attention and context window; with free code, the P3 backlog gets done in parallel and the best result is picked [00:05:10]. (→ lesson 47, 55)
- "500 little decisions" in one patch are unwritten non-functional requirements; the team writes them down once, per persona (front end, reliability, QA), so every run gets the best of every person [00:08:52]. (→ lesson 46)
- Review feedback is a context failure signal: a weekly "garbage collection day" turns the week's slop into docs, lints and tests so the class of error cannot recur [00:37:43]. The loop: comment, repo doc, failing test or reviewer agent, self-heal. (→ lesson 46, 55; NEW: the learning loop of a factory)
- Checks that teach: a lint failure should carry the fix ("parse, don't validate at the edge") because the message is a prompt [00:14:22]. (→ lesson 46)
- Surface instructions just in time, not up front, to avoid overwhelming the agent [00:25:15]. (→ lesson 46)
- Structure checks on the code itself: file length cap, dependency edges between layers, one canonical helper per job [00:13:51]. (→ lesson 46)
- Make the work the same everywhere (one language, one ORM, one way to write CI) so the next token is easy to predict [00:35:45]. (→ lesson 46)
- Reviewers can block, defer or reject: review agents per persona; "being prescriptive that every feedback must be addressed" risks the agent being "bullied by all of the reviewers" [00:29:47]. (→ lesson 48)
- Plans: an approved plan nobody reads encodes instructions you may not want; put plans in their own PR and review them [00:40:45]. (→ lesson 54)
- "Every time I have to type continue to the agent is a failure of the harness" [00:33:30]. (→ lesson 55)
## Evidence and numbers
- "for the last 9 months ... building software exclusively with agents" [00:00:51] (fact candidate: one team's experience).
- "750 packages in the PNPM workspace" [00:34:37]; three to five PRs per engineer per day, which made merge conflicts miserable [~00:37:00].
- Token use split "a third a third a third" between planning/curation/docs, implementation and CI [00:40:03]. Over a billion output tokens a day was said by the host, not the speaker.
## Against the course
- Lesson 54 (light or dark: how much to read): he mostly does not read plans or code and relies on tests and reviewer agents, a "dark" stance; the course asks the learner to decide. Add as one end of the range, noting he paid for it with a week of guardrail work each week.
- "Code is free" nuances lesson 47 (cost per accepted result): his argument is that cost sits in acceptance and attention, which agrees if framed that way.
## Usable material
- Diagnosis: PRs stay open for days, merge conflicts grow, reviewers repeat the same comment each week; first wrong step is a rule that lives in a person's head.
- Prediction: "Which removes more review load: a doc, a failing lint with a fix message, or a reviewer agent?"
- Non-code analogue: a campaign editor who writes the style guide once and a checker flags every breach.
- Explanation prompt: take a comment you repeated three times; where would it live so the agent meets it before you do?
