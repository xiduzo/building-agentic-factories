# Understanding is the new bottleneck — Geoffrey Litt, Notion
- id: WkBPX-oDMnA · url: https://www.youtube.com/watch?v=WkBPX-oDMnA · date: n/a · minutes: 19
- speaker / org: Geoffrey Litt, design engineer, Notion
- substance: 5
- lessons: 48
## Gist
People think they must understand agent work to verify it. Agents are getting better at verifying, so that case weakens. The lasting reason is to participate: your next idea comes from what you understand. Unchecked, you build "cognitive debt". He borrows from education: agent-written explainers, quizzes as a gate before you hand work on, and small throwaway "microworlds" you can play with.
## Ideas the course can use
- Two reasons to understand: to verify (shrinking as agents improve) and to participate (stays). (→ lesson 48)
- Cognitive debt, an analogue of technical debt: you get away with it, then realise you cannot take part. (→ lesson 48; NEW: cognitive debt)
- Explainer order: background first, then intuition before detail, interactive figures (used with care, can be slop), then the change in "literate" order with prose before each file. (→ lesson 48)
- Quiz as speed regulator: rule "I do not send work to a colleague to review unless I can pass the quiz on what my agents wrote". Moves speed from "speed of correctness" to "speed of understanding". (→ lesson 48; fits explanation/recall tools)
- Microworld: agent builds a throwaway tool (debugger with a timeline, step-by-step "game" of a migration) that lets you feel how a system works. Point is the person changes, not the tool. (→ NEW: learn-by-simulation for reviewers)
- Shared spaces: multi-person plus agent threads and commentable documents build shared understanding on a team. (→ lesson 48)
## Evidence and numbers
- Anecdotal only. Mentions agents "landing 50,000 line PRs" [00:01:15]; cites "cognitive debt" term (Margaret Storey, Simon Willison blog) and Matuschak's "books don't work".
## Against the course
- Nuances a lesson that says review exists to check correctness: he says correctness checking is the part humans can hand over; understanding stays. Also against "humans out of the loop for speed".
## Usable material
- Failure story (first-hand): he sent a PR to a coworker believing he understood, she asked a basic question, he could not answer. Diagnosis step: the gap was the author's understanding, not the code.
- Prediction: "Agent output is correct every time for a month. What does the team lose?"
- Explanation prompt: "Explain the change as if to a colleague; compare with a sample." Recall: five medium-difficulty questions on the change.
- Non-code: a campaign analyst quizzed on an agent-written report before sending it on.
