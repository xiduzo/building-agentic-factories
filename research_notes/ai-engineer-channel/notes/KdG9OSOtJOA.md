# Why No One Agrees on What Their AI Tokens Cost - Pratyusha Duvvuri, Cisco
- id: KdG9OSOtJOA · url: https://www.youtube.com/watch?v=KdG9OSOtJOA · date: unknown (meta empty) · minutes: 19
- speaker / org: Pratyusha Duvvuri, tech lead for agent observability (Galileo, now Cisco); she demos her team's product
- substance: 2 (product demo; the three audiences for cost data is the one general idea)
- lessons: 47, 41
## Gist
She asked about 100 companies what "tokenomics" means and got 100 answers. Her definition: the observability and interpretability of token usage and cost. Engineers, engineering managers and finance each need a different view of the same spend, and provider dashboards serve none of them well. Most of the talk is a dashboard demo.
## Ideas the course can use
- Three readers of one cost number: the engineer asks "which model, am I over my monthly budget"; the manager asks "which team gets results for the cost, is adoption rising"; finance asks "what is the return, who owns the spend" [00:05:07-00:06:20]. A cost-per-result figure needs a view per reader. (→ lesson 47)
- Cost across providers sits in many dashboards, and a provider can revise a bill after the fact ("reconciliation"): 100k said, 120k later [00:07:28-00:07:46]. Treat a cost figure as an estimate that can move. (→ lesson 47)
- Spend must map to an owner, and the finance owner tree differs from the reporting tree of people [00:07:55-00:08:24]. Same split as keys per team in lesson 47. (→ lesson 47)
- Cheaper model for internal use, best model for customer-facing work: internal case 96% on evals with a cheap model, 99% with the top model; she kept the cheap one inside the company and would pay the 3% for customers [00:03:08-00:03:51]. (→ lesson 47)
- Forecasting is the biggest worry for managers and finance: will we blow the budget in a week or a month; the projection has wide variance [00:12:14-00:12:45]. (→ lesson 47)
- Surprise: sales used more tokens than engineering at one customer [00:14:00]. Adoption is not only an engineering matter. (→ NEW: non-engineering teams as heavy agent users, 47 side note)
- Next on her list: tie business outcomes (customers landed, migration done) to token use [00:16:25]. That is the cost per accepted result idea, not yet solved. (→ lesson 47)
## Evidence and numbers
- "we surveiled at least 100 different customers/companies" [00:00:40] (fact candidate: tokenomics has no shared definition; weak, her own survey).
- Pricing differs per customer: "4 cents per credit", "3 cents", or free until $30 then 10 cents [00:04:23-00:04:32] (supports: unit price is contract-specific).
- Zero to general availability in 10 weeks [00:15:57]. Pitch detail.
- Quotes a CEO post of "1.5 million dollars in one week" and a statement about spend per employee [00:02:05-00:02:37]; second-hand, not usable as fact.
## Against the course
- None found. Lesson 47 says to measure cost per accepted result; she says the outcome link is still future work, which fits.
## Usable material
- Diagnosis: a manager sees one team over budget and one team under; the cheaper team misses its goals. First wrong step: judging by spend without the result per team.
- Explanation prompt: for a factory you know, write what the person who runs it, the person who leads the team and the person who pays each need to see.
- Prediction idea: the provider bill for the month changes after close; which figure do you trust?
