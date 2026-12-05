# What We Learned Deploying AI within Bloomberg's Engineering Organization
- id: Q81AzlA-VE8 · url: https://www.youtube.com/watch?v=Q81AzlA-VE8 · date: n/a · minutes: 18
- speaker / org: Lei Zhang, Bloomberg
- substance: 3
- lessons: 47, 53 (also 48, 46)
## Gist
A very large engineering organisation deployed AI coding tools, measured, and found gains faded outside greenfield work. They focused on maintenance work (patch "uplift" agents, incident response agents), built a golden path (gateway, tool directory, platform for tool servers), and used training, communities and leader workshops to drive adoption.
## Ideas the course can use
- Golden path: make the right thing very easy and the wrong thing very hard; easy proofs of concept, quality control only for production. (→ lesson 46)
- Pick work people dislike and that has a check: patch and migration agents need a deterministic check; without one patches are hard to apply. (→ lesson 26 or 46)
- More agent code raised open pull requests and time to merge: review becomes the limit. (→ lesson 48)
- A tool directory stops ten teams building the same review bot or tool server. (→ lesson 46)
- Adoption: new hires learn AI coding in onboarding and become change agents; individual contributors adopted more than leaders, so leaders get workshops. (→ lesson 53, the people)
- AI changes the cost function: some work gets cheaper, some dearer, so redo the do-or-not decision. (→ lesson 47)
## Evidence and numbers
- "More than 9,000 engineers" [00:01:00 approx.] (fact candidate: scale; speaker's own claim).
- Surveys showed quick gains for prototypes and scripts; "the measurements dropped" outside greenfield [~00:03:00].
- "Average open pull requests increased and time to merge also increased" [00:07:53].
- Onboarding programme "more than 20 years" old [00:13:56]; ICs show "stronger adoption" than leaders [00:16:21].
- Gateway, directory and platform described as the "paved path" [00:11:41].
## Against the course
- None found. No numbers for the size of the drop or the merge delay.
## Usable material
- DIAGNOSIS: patch agent opens hundreds of pull requests; merge time grows; first fault is no deterministic check before the pull request.
- Prediction: "what happens to time to merge when agent output doubles and reviewers stay the same?"
- Non-code: a shared directory of approved tools for a finance or marketing team.
