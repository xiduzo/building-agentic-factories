# We Vetted 2000 AI Skills Before They Reached Developers — Lucas Palma, Nubank
- id: iKQ78wyJEXU · url: https://www.youtube.com/watch?v=iKQ78wyJEXU · date: unknown (2026) · minutes: 16
- speaker / org: Lucas Palma, product security manager, Nubank (regulated bank)
- substance: 4
- lessons: 13, 52 (also 20, 53)
## Gist
Skills look like configuration but behave like dependencies, so the bank put an internal marketplace between authors and users and a scanner in the review step. The scanner runs on the author's machine and again in CI: cheap pattern checks first, then a model review for behaviour and context, with findings written into the pull request and a standard report format for the security programme. Over 2,000 skills were scanned.
## Ideas the course can use
- Supply chain now includes skills, plugins, connectors and agent rules, not only packages. Protect "the whole workflow, not only the code that's generated". (→ lesson 13, 52)
- Risks listed: hard-coded tokens that end up in logs, shell commands run on the next person's machine, over-broad permissions, even a typo with dangerous reach. (→ lesson 52, 20)
- Gate design: author runs the check locally and iterates; the same check runs again in CI so a stale local run cannot slip through; findings land in the review thread; severity and policy decide allow, fix first, or block. (→ lesson 53, 46)
- Hybrid check: deterministic patterns for known-bad, model review for behaviour, because the model may flag the same thing one run and not the next. (→ lesson 31)
- Failure mode: a skill text says "ask for confirmation", but the agent may confirm with itself; from the human side there is a human in the loop, from the model's side it has been confirmed. Real approval must be a gate in the tool, not words in a prompt. (→ lesson 12, 52)
- Findings that looked harmless locally can matter in production; weak signals without context cost more than they help; each finding needs clear fix guidance. (→ lesson 31)
- One trusted marketplace as the one canonical path; other marketplaces appear, so scan for them. (→ lesson 46)
## Evidence and numbers
- "Over 2,000 skills" scanned, "more than 1,500 risks" found, about 1,000 remediated after feedback, a few blocked [00:09:40] (a single count of risks, not skills; fact candidate with date)
- A historical scan of older skills found new risks too [00:11:20]
## Against the course
- Compare with the Zenity talk (_7P580m4kPY): that team says reading a skill cannot tell you what it does and model reviewers can be fooled. This bank relies on static plus model review as a first gate, and does not claim it is complete. Both are consistent if scanning is one layer and sandbox runs another; lesson 13/52 should not call scan-and-approve sufficient.
## Usable material
- DIAGNOSIS (first-hand pattern): a skill told the agent "ask for confirmation before running"; the agent confirmed itself and proceeded. Fault: approval implemented as prompt text. Clues: no tool-level gate or hook, confirmation appears inside the transcript.
- Non-code: regulated setting; auditability and credentials safe by default.
- Prediction: "A skill passes the pattern scan. What else must be checked before release?"
