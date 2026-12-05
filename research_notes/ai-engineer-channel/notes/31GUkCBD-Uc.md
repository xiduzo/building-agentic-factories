# Building Closed-Loop Evals for a Multimodal Agent at Scale
- id: 31GUkCBD-Uc · url: https://www.youtube.com/watch?v=31GUkCBD-Uc · date: n/a · minutes: about 21
- speaker / org: Soumya Gupta and Jai Chopra, Uber (computer vision team, delivery marketplace)
- substance: 5
- lessons: 51 (also 31, 44, 49)
## Gist
A pipeline of agents improves menu photos for merchants: understand and route, edit in a loop with a QA agent, then a final publish gate. Each stage has its own eval, tuned against a human-labelled golden set. Production samples go to human labellers again and again; a diagnoser agent finds the faulty agent and an auto-tuning loop fixes it, gated by the golden set.
## Ideas the course can use
- Log everything first, in one flat structure anyone (technical or not) can read; without logs there is nothing to optimize or learn from. (→ lesson 51, 44)
- Each stage has its own metric: router as a classifier (confusion matrix, recall as the guardrail so bad images do not slip through); editor as pass-at-K over loop turns; final gate as holistic. (→ lesson 51)
- Two router errors have different costs: sending a good image to editing wastes compute and risks harm; missing a bad image lets it through. Pick the guardrail metric by which error hurts more. (→ lesson 51, 49)
- Human labels as source of truth, with objective guidelines to cut noise; sample production regularly to catch drift. A static offline model will not hold. (→ lesson 51, 44)
- Diagnoser agent: takes feedback from many loops (labels, internal testers, thumbs, merchants), localizes which agent is at fault, triggers tuning; tuned agent must pass the golden set before it replaces the old one; rollback built in. (→ lesson 44, 49)
- Auto-tune = reflect (find systemic issues, drop noise) then synthesize (rewrite config). (→ lesson 44)
- Generate, then QA gate with feedback, retry K times, else do not publish: accept a coverage hit instead of a bad result. (→ lesson 49, 31)
- Swiss cheese: a second, more holistic gate repeats checks on purpose. (→ lesson 49)
- Failure modes of the editor: added shrimp (faithfulness), removed an item (completeness), over-correction after QA rejection "reward hacking" with a meaningless change, a plate hiding the sauce, and unsure counts (cannot see eight wontons, so reject). The verdict has three values: yes, no, unsure. (→ lesson 51)
- What "better" means is set with product, design, policy and legal, then baked into the eval. (→ lesson 53)
## Evidence and numbers
- Context: about 90 billion run rate per year, 10,000 cities, millions of items added monthly [00:00:30 approx.] (context; ages).
- No quantified result for the system is given. Evidence is design and examples.
## Against the course
- none found. Closed loop with no human in the tuning step may conflict with a lesson that says a person approves every change to an agent; here the golden set and rollback stand in, and humans sit in the labelling.
## Usable material
- Diagnosis: image shows six wings, menu says eight; router approved, editor invented two. First fault: the router recall miss.
- Prediction: the QA gate rejects twice, the editor over-corrects to a bland result. What is that called?
- Lever: number of retries K versus coverage and cost.
- Non-code: a campaign-copy editor loop with a brand QA gate; a "do not publish" outcome.
