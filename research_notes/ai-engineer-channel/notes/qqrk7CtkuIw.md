# How Anthropic Builds: Lessons from Labs - Mike Krieger, Anthropic
- id: qqrk7CtkuIw · url: https://www.youtube.com/watch?v=qqrk7CtkuIw · date: unknown (not in local data) · minutes: 26
- speaker / org: Mike Krieger, member of technical staff, Anthropic Labs (interviewed on stage)
- substance: 3
- lessons: 53, 48, 49, 36
## Gist
An on-stage interview about how an AI lab's experimental group works: delegate an end state rather than a task, be "unreasonable" in what you ask, work through tagging an agent in shared chat, and review through intent and trade-off write-ups instead of reading every line. Loose pods with two-week persevere-or-pivot reviews; some advice on burnout. Mostly anecdote; talk is by an interested party.
## Ideas the course can use
- Shift from task delegation to stating the end state and letting the agent work, with trade-offs and questions surfaced on the way. (→ lesson 25, 36)
- Early AI products boxed the model in (little tool access), which made it hard to ask for much; giving a general work environment lets it fix its own problem (write a script when the built-in parser fails). (→ lesson 9)
- Multiplayer delegation: seeing others tag the agent with big asks ("you own this part, watch this channel, take tasks") raises your ambition; treat it like a teammate with memory that acts first. (→ lesson 16, 39)
- Bottleneck is not only review time but "human ability to fully conceptualize" a 2,000-line change; share an explanation of intent and trade-offs instead, and ask the agent questions about the change. (→ lesson 48, 29)
- Risk tiering of review: important changes get scrutiny; cosmetic visual changes "fix forward". (→ lesson 49)
- Measure before you need it; use rollouts, flags and runtime config that change in seconds (advice from early photo-app scaling). (→ lesson 45, 24)
- Large port done over a weekend by a verify-and-compare workflow; use production data and segmented tests for conversion; the hard part is finding the incremental boundary. (→ lesson 34, 26)
- Finance: free-form generation fails; keep verifiability, audit log and data provenance while leaving application freedom. (→ lesson 56)
- Writing code "was never the limiting part" for a startup; understanding users is. (→ lesson 53)
- Pods drawn from a pool per bet; a "directly responsible" lead with no reports; unship features. (→ lesson 55)
## Evidence and numbers
- Co-host says "60 something percent of your code is written" through tagging today [00:07:35] (interviewer's claim, not the speaker's; do not use)
- Review cadence: "two-week reviews ... persevere or pivot"; projects shut down "every single one of those cycles" [00:12:05] (speaker's claim about own group)
- Speaker: does not review every line of pull requests; asks the agent questions [00:10:35] (self-report)
## Against the course
- Lesson 48 stresses review as bottleneck: consistent. Lesson 9 (tools an agent cannot misuse) leans toward limits; the speaker argues that tight boxes hurt, so lesson 18 should explain limits live in the harness, not in a small tool set.
## Usable material
- Diagnosis candidate: 2,000-line change sent for review with no explanation; reviewer approves by skimming.
- Prediction: a finance agent given free-form freedom vs one with a verified data set: which can be audited?
- Explanation prompt: what would you put in an intent-and-trade-offs note so a reviewer can skip reading the diff?
