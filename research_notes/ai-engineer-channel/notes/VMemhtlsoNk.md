# Agents Don't Do Standups: Building the Post-Engineer Engineering Org — Mike Spitz, PFF
- id: VMemhtlsoNk · url: https://www.youtube.com/watch?v=VMemhtlsoNk · date: unknown · minutes: 17
- speaker / org: Mike Spitz, PFF (a sports data company)
- substance: 3
- lessons: 53, 55
## Gist
A case study: two strong engineers at a company of about 20 engineers ran a spec-to-design-to-tickets-to-PRs-to-QA flow with agents and dropped Scrum. Speaker claims about 25 times more deploys and about 10 times output, with customer satisfaction up. He admits a small team is faster by itself.
## Ideas the course can use
- The flow he built: agent interviews the person to make the spec, a lightweight design document by an agent from past documents, feedback from engineers, tickets and PRs made automatically, a QA agent checks each ticket's acceptance criteria on staging. (→ 55, → 53)
- Ceremonies replaced by state: ticket status updates from PR status, so no standup; estimation dropped; refinement happens in the spec; retro replaced by a customer survey and flag problems at once. (→ 53)
- Tickets built so none block each other; blocks are flagged. (→ 55, → 37)
- Use agents for review feedback people dislike giving (naming, style); keep humans on system design. (→ 33 or review lesson)
- See the engineering life cycle as a factory of small composable steps, each a skill (branch name, feature flags, API pattern). Beware other people's skills that carry opinions you do not hold. (→ 54, → 46)
- Start on non-critical systems, with the strongest engineers, in phases. (→ 53)
- A detailed design document up front limits over-engineering and thousand-line changes. (→ 31, → 46)
- Measure by the customer, not by output: counts of PRs or code say nothing. (→ 31, → 51)
- Next step he wants: an agent that reads failed acceptance criteria and opens fixing PRs ("self-heal"). (→ 55)
## Evidence and numbers
- "25 times more of deploys": two engineers deployed about five times a day, a team of about 10 once every five days [00:02:10] (fact candidate, one company, self-reported; he flags the small-team caveat)
- "10x" output, from tickets blended with code complexity [00:03:30] (self-reported measure)
- Quality score 8.6 out of 10 versus about 7 to 7.5 before AI [00:04:20] (survey, self-reported)
- Features took "under two months" against an estimate of four [00:03:50]
- About 20 engineers, 200 employees; case study January to March [00:01:00]
## Against the course
- Mild: he drops estimation and sprint planning, but expects to estimate token spend later "once the subsidization of tokens ends"; relevant to lesson 41 on cost.
## Usable material
- Diagnosis: agents "like to use shortcuts"; a QA agent passes tickets whose acceptance criteria were weak. Where did it go wrong first: criteria.
- Prediction: remove standups and estimation; what must replace the information they carried? (status from work items)
- Non-code: a campaign flow where an agent interviews the owner for a brief and checks each deliverable against its acceptance criteria.
