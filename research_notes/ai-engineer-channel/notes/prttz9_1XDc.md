# Enhancing Quality and Security in CI: Gunjan Patel
- id: prttz9_1XDc · url: https://www.youtube.com/watch?v=prttz9_1XDc · date: unknown · minutes: 18
- speaker / org: Gunjan Patel, director of engineering, Palo Alto Networks (side project, not a product)
- substance: 4
- lessons: 42, 44
## Gist
He puts slow, careful agent work into the CI step of a pull request, where nobody is waiting: a "fast" assistant helps the developer in the editor, and a "slow" reviewer runs after the push. The reviewer improves names and comments, builds tests in layers, finds security issues with a debate between three role-played staff, and only proposes fixes for a human to choose.
## Ideas the course can use
- Fast agent versus slow agent: the editor assistant must answer in seconds; the CI agent has "all the time in the world", so it can iterate, reflect and use a second model. Match the time budget to the place in the flow. (→ 44, → 42)
- Write tests in layers rather than "generate unit tests for this code": (1) the model states the expected behavior of the code from comments, README and PRD, as a baseline; (2) an adversarial pass lists edge cases without writing tests; (3) personalize with team priorities and past bugs; (4) only then write the tests and loop until they pass. (→ 44, → 41)
- Run the tests before a human looks at a proposed fix, so the human does not spend time verifying. (→ 44)
- A context file (cloud provider, internal or customer-facing, personal data present, front end or back end, security policy, bug history) steers what the reviewer looks for. (→ 42, → 16)
- Improve names and comments first, because the model reads intent from them: "rev" becomes "annual revenue" and the model brings finance knowledge to bear. (→ 16)
- Three role-played staff (red team, the developer, an engineering manager with business context) debate each issue for risk and effort, then a separate model checks the result against the original intent. (→ 41)
- Ask for a ranking, not a list: "when you ask AI to find issues it's going to find issues; it's never going to say no it's fine" [00:13:11]. (→ 41)
## Evidence and numbers
- A critical logic bug in a container orchestrator project, found after the model's training cut-off, which static analysis tools would not flag "because it's a logical thing" [00:16:21] (his one example; anecdote).
## Against the course
- The three-role debate is his own idea, offered with a claim that "some research paper" supports it; he cites none. Treat as unproven.
- He suggests the agent never edits directly: it proposes, a human decides. Consistent with the course.
## Usable material
- Diagnosis idea: a reviewer agent that always finds "something wrong" and never says fine. The first wrong step is asking for findings without asking for ranking and a pass/fail.
- Failure: asking a model to "generate unit tests for this code" directly "doesn't do a very good job" [00:09:00].
- Non-code: the layered approach (baseline, adversary, team priorities, final write) fits any checking job, e.g. a report review.
