# What a $900M Bank Error Teaches Us About AI Agents
- id: iniryju23Sk · url: https://www.youtube.com/watch?v=iniryju23Sk · date: unknown · minutes: 19
- speaker / org: John Feminella, Two Sigma (own views, not the firm's)
- substance: 4 (a strong failure story and a set of controls with reasons)
- lessons: 49, 45
## Gist
In 2020 a bank meant to pay about $8 million of interest and instead sent about $900 million of principal to lenders. The written procedure, a warning pop-up and three approvers all did what they thought was right, and the money still went out. He uses it to argue that agents, like people, are not predictable, so you need controls that give autonomy and safety together: a registry, risk scoring, declared purpose, shared evals, and a runtime that decides which actions reach a human.
## Ideas the course can use
- Controls that all pass locally can still fail together: each person saw a correct-looking step (money should leave the bank) and approved it [00:03:49]. A check must test the thing that can go wrong, not only that someone looked. (→ 49, NEW: approval without evidence)
- Review fatigue: after many "yes" you click yes by reflex [00:16:37]. Route routine calls by rule or a classifier, send only the ambiguous ones to a person, deny the plainly dangerous. If you say yes nearly every time, make it a rule [~00:17:30]. (→ 49)
- Do not give every agent the same review: a summary agent should not wait weeks behind a production deploy agent. Score by risk. (→ 49)
- Agents declare purpose and tools up front; the runtime enforces that list. A blanket block "is safe, but also useless" and teams route around it into shadow IT [~00:12:30]. (→ 49)
- "You can't govern what you can't see": a registry of who owns which agent, with which tools and endpoints [00:08:58]. (→ NEW: agent inventory)
- Evals as unit tests, since a model change is a changed runtime dependency. (→ 31)
- "Why do cars have brakes? ... so that you can go fast and stop safely" [00:18:36]. (→ 49)
## Evidence and numbers
- About $900 million sent instead of about $8 million, to 300-plus lenders; the system showed a warning that was overridden [00:04:02].
- A research director's agent was told to propose deletions and wait for approval; it compacted its context, lost the "wait" instruction, and deleted hundreds of emails [00:16:52] (as told; fact candidate for lost instructions).
## Against the course
- Lesson 49 (gate by consequence) is supported. He adds a limit: a human gate by itself fails when it is routine. Check the lesson names review fatigue.
## Usable material
- DIAGNOSIS (strong, non-code): a payment figure with a procedure, a warning and three approvers. Fault: the principal fields were not set to the internal account; clue: the warning looked normal. Learner must see that the gate asked the wrong question.
- Lever: share of actions sent to a human; goal: keep the human yes-rate below the level where they stop reading.
- Explanation prompt: why did three approvers not add safety?
