# Engineering Agency out of the Happy Path — Matthew Jewkes, Standard Cybernetics
- id: wWisOHEcMPE · url: https://www.youtube.com/watch?v=wWisOHEcMPE · date: unknown · minutes: 20
- speaker / org: Matthew Jewkes, Standard Cybernetics (earlier founder of a biopharma data company, sold to a data firm in 2023)
- substance: 5
- lessons: 45, 24
## Gist
He argues for full automations: take people off the normal path completely and use them only for exceptions. Agents' freedom is a cost in business settings (hard to maintain, odd failures, many decisions for experts), so he keeps agency out of the main path and uses it only to filter inputs and route cases. Case study: indexing millions of drug-industry documents, reaching "three and a half nines" on the tasks that matter most.
## Ideas the course can use
- Full automation is different from human-in-the-loop: the person handles exceptions and does not approve each case. Agents that notify experts constantly burden judgment instead of freeing it. (→ 45, → 24)
- Use agency to reduce variance, not to add it: an agent pre-filters inputs (does this task match the happy path? is it adversarial? does it look business-critical?) and escalates the rest. This is an escape hatch for the whole system. (→ 24, → 45)
- Case routing: sort every case into (1) normal, (2) critical errors, (3) undecided or contentious, (4) exceptions and new things. "We spent at least as much time building case routing as the final error climbing" [00:08:00]. The routing logic: if the model is confused or the case is unusual, abort, describe, categorize, skip; if plausibly business-critical, send to a heavily tested pipeline; if still unsure, return to a human. (→ 24, → 41)
- Two kinds of hard cases: cases where two experts would confidently disagree or the organisation has not decided (the model flips between runs), and cases truly new to the field. Do not push these through the normal system. (→ 24, → 5)
- Climb accuracy in stages: about 83% after a few sprints; about 95% once ambiguous and exception cases were taken out; then hill-climbing against about a thousand evals to reach three and a half nines. (→ 41, → 44)
- Evals: bring domain experts examples, not a blank spreadsheet; "bringing a blank spreadsheet to a busy expert doesn't create momentum" [00:04:35]. Everyone must read why the model failed each time: "exhausting work". (→ 41)
- Release only after a random sample showed it beat the historic human work; people win on a single case but not "at scale" with fatigue and time pressure. (→ 41, → 48)
- The by-product: the sorted exceptions become a queue for experts. Undecided cases piled up let an expert decide to freeze low-value work; scattered novel cases, once grouped, show where to invest. Organised "exhaust" reveals market signals. (→ 53, → NEW: exception queue as a product signal)
- Choose targets: scaled, already earning material revenue, existing written specs (even poor ones), detail-oriented. Not for startups in discovery, not for subjective, judgement-heavy work. (→ 5, → 24)
## Evidence and numbers
- "three and a half nines of accuracy on the tasks the business most valued" [00:04:35] (his own project; fact candidate if sourced).
- Even top models "fail 2 3% of the time" on multi-step workflows [00:06:09] (his observation).
- Tens of thousands of tasks a month; 3-5% exceptions or escalations [00:06:09].
## Against the course
- Direct contrast with any lesson that says a person approves agent work in the loop: he says to remove people from the happy path and keep them for exceptions. Also contradicts the Sonar panel's view of gradual trust, since he gets trust by a measured sample beating human work, not by watching.
- A lesson on adding agents to a work process should show that he avoids autonomy at runtime for the main path.
## Usable material
- Strong non-code worked example (document indexing in drug development) for routing: great for a figure with four lanes.
- Prediction: "A model answers yes on one run and no on the next for the same question. Which lane?" (undecided; keep it out of the normal pipeline).
- Failure story, first-hand: first build was a research-and-assignment agent that hit 83% and the team was pleased; the evals showed the problem was not model quality but contested and critical cases mixed together [00:06:09]. Diagnosis step: the first wrong move is scoring everything with one number.
