# How Building with AI Can Double the Throughput of Your Engineering Team — Brian Scanlan, Intercom
- id: 4_VQBbs2iQA · url: https://www.youtube.com/watch?v=4_VQBbs2iQA · date: unknown · minutes: 22
- speaker / org: Brian Scanlan, senior principal engineer, Intercom
- substance: 4 (a measured case: one platform, written skills, and auto-approval of a safe class of changes)
- lessons: 53, 47, 48, 49
## Gist
A 15-year-old company set a goal in mid-2025 (his words: "middle of last year") to double engineering throughput in a year, measured as code changes per person. It chose one coding agent as the platform for everyone, connected it to internal systems, taught it company rules as skills, hooks and plugins, and staffed a full-time team. It reports the goal reached in under a year, with review now the bottleneck and 17.6% of pull requests approved automatically.
## Ideas the course can use
- Treat the agent as a new hire: onboard it with the same rules, architecture, testing standards and security rules; when it errs, update the guidance. A flywheel that every engineer feeds. (→ 46)
- Choose one platform: "like being multi-cloud", compounding gains are lost if work spreads over many tools. (→ 46)
- Small, durable, testable skills checked by back-testing against the company's own history of changes and incidents; skills updated by the loop. (→ 51)
- Give problems, not tasks: he joined a data-leak incident, the agent found a skill holding the company's breach policy that he did not know existed, analysed it and gave next steps in 2 minutes versus about 20. (→ 42)
- Auto-approve a safe class: reviewer agents, labelled by humans and back-tested, plus shaping pull requests toward "very safe and simple" ones. Auditors accepted this: "you do not need humans in the loop to meet these certifications ... you do need to know exactly what you're doing" with audit controls. (→ 49, 53)
- The new bottleneck is code review. (→ 48)
- Hooks send skill use to a telemetry system; all session transcripts go to storage for data mining and skill checks. (→ 31, 53)
- Leadership work: job descriptions state that not adopting AI "is not meeting expectations"; repeat the message; celebrate wins; hackathons; full-time team. (→ 53)
- Maturity path for people: use it for everything, then automate your work into a skill, then write and improve skills, then shape the environment for agents. (→ 53)
- Side effect: defects closed faster than ever; some teams went for "backlog zero". (→ 47)
## Evidence and numbers
- "double the throughput of engineering" measured as "code changes per R&D person" [00:04:15]; "reached the doubling PR throughput in faster than 1 year" [00:15:45]. He admits "every measure is bad once you start measuring it". Intercom's own claim; the inflection also followed a model-capability jump around Christmas [00:05:00].
- "17.6% ... approval rate of our automatic code approval" [00:16:35] (fact candidate, one company, with sign-off by auditors for SOC 2, ISO 27001, HIPAA per the speaker).
- Pull requests produced via the agent "in the 90 somethings" percent [~00:16:00] (unclear; says earlier numbers were "wonky").
## Against the course
- Tension with lesson 53 (named person answers) and 49: the speaker says automatic approval by agents met audit standards. The course's lesson 53 says "an approval by an agent names no person". Nuance: Intercom's approvers sit on a written, tested rule, with a named owner for the rule; lesson 53's own "named owner for the fast lane" step matches this. Good basis to keep the framing that a rule owner answers.
- Tension with lesson 47: throughput is counted in pull requests per person, which is output, not accepted value. A defect trend is given, which helps.
## Usable material
- Prediction: "Which pull requests may be approved by an agent?" (very small, simple ones; back-tested; with an owner).
- Lever idea (49): share of changes in the automatic lane vs defects that reach production.
- Non-code: a finance team auto-approves invoices under a limit that match an order; an owner holds the rule.
- No failure story beyond "CI melted" (no detail).
