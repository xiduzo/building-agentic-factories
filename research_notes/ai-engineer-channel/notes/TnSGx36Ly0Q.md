# Government Agents: AI Agents Meet Tough Regulations — Mark Myshatyn, Los Alamos National Lab
- id: TnSGx36Ly0Q · url: https://www.youtube.com/watch?v=TnSGx36Ly0Q · date: 2026-01 (approx; talk refers to memoranda "in April") · minutes: 16
- speaker / org: Mark Myshatyn, enterprise AI architect, Los Alamos National Laboratory
- substance: 3 (a view from the buyer's side with the strictest data rules; short on technique)
- lessons: 18, 52, 53
## Gist
A national lab uses agents to speed up science, such as a design agent that proposes a fusion capsule and then runs the code on its supercomputers. Data in classified tiers needs trust in builders, and rules stack up (security control catalogues, cloud authorisation, defence impact levels). The talk asks vendors for four things: explainability, isolation, governance, and speed of updates in restricted environments.
## Ideas the course can use
- Agents as part of a real tool chain: the model proposes a hypothesis; decades-old simulation code runs it on high-performance computers; the model is not the only "model". (→ 10, 46)
- Data tiers set where an agent may run: open, controlled, classified, "born classified". More restricted data means isolated or self-hosted models. (→ 52, 22)
- Trust the agent like staff: "we need to be able to trust our agents the same way we trust our staff", and accountability runs to citizens, not shareholders. (→ 53)
- Four asks of a vendor: explainability (how did it reach that decision), isolation (build so it can run in the smallest allowed cloud environment, then it runs anywhere), governance (a bill of materials, patch plans, paperwork), and speed (restricted versions often lag a year or more; export-law rules explain why). (→ 52, 53)
- Governance is still "on the drawing board": agencies must write strategies, define high and low risk, govern pilots. (→ 53)
## Evidence and numbers
- "13 nuclear facilities", "40 square miles", about 20,000 researchers [00:03:36] (context only).
- "over 1,000 different security controls" in one catalogue revision [00:08:25] (not for lessons).
- US government memoranda numbered M-25-21 and M-25-22 on AI use and buying, dated April (2025) [00:06:01] (fact candidate; check source and date).
## Against the course
- None found.
## Usable material
- Non-code: a design agent whose output is checked by a trusted simulator, not by itself; useful for "the model proposes, a trusted tool verifies".
- Weak for diagnosis. No failure story.
