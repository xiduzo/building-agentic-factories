# Your AI Agent Starts Every Session Like a New Hire - Killian Carlsen-Phelan, Sonar
- id: 8vDzncmzxyg · url: https://www.youtube.com/watch?v=8vDzncmzxyg · date: n/a (not in meta) · minutes: 17
- speaker / org: Killian Carlsen-Phelan, Sonar (code verification vendor)
- substance: 2
- lessons: 12, 16, 18, 23, 29
## Gist
A product demo for a plugin that gives a coding agent the project rules and a map of the code before it writes, then runs a fixed analysis after each edit. The general idea: guide the agent before, check it with a deterministic tool after, and do not let an agent grade its own work.
## Ideas the course can use
- Guide, then verify: give the agent the guidelines and a map of the code first (fewer searches, fewer tokens), then check each edit with a tool that gives the same result on the same code. (→ lesson 23, → lesson 29)
- A deterministic check on every file edit, run by the harness, with no need for the agent to remember it. A deeper check before the turn ends. (→ lesson 23, → lesson 18)
- The speaker says an agent checking itself, or another agent reviewing, is one of the least reliable guards: it misses and invents findings. A fixed-rule check sits between two AI steps. (→ lesson 29, → lesson 27)
- Failure story: the agent wrote its own tests and they passed, yet it left a temp file without explicit access rights. Tests did not cover it; the check did. Its first fix leaned on a default and the check refused it, so the agent fixed it again. (→ lesson 29, → lesson 31)
- Old problem repeats: the agent copies patterns that already exist in a code base, including its bad ones. (→ lesson 12)
## Evidence and numbers
- "surveyed over 1,100 developers ... 96% do not fully trust AI-generated code", and "48%" verify fully before they push [00:03:44] (fact candidate: trust gap; vendor survey, no date given)
- "36% fewer tokens on average" and "44% reduction in production outages" [00:07:23] (vendor claims for the product; no method stated; do not use)
## Against the course
- None found. The "fixed check beats AI review" claim is stated more strongly than lesson 29 likely says; it comes from a vendor that sells fixed checks.
## Usable material
- Diagnosis: all tests pass, yet a security flaw ships. Find the step where no check looked at file access rights.
- Prediction: the agent fixes a finding by relying on a default. Does the fixed check accept it?
- Non-code: a style-and-claims check on a report that runs after every edit.
