# Move Fast Break Nothing: Dedy Kredo
- id: oJz4wveQ4oM · url: https://www.youtube.com/watch?v=oJz4wveQ4oM · date: unknown · minutes: 13
- speaker / org: Dedy Kredo, co-founder, Codium AI (a code testing and review product)
- substance: 2
- lessons: 42, 48
## Gist
He argues that code generation needs a critic, like the two networks in a generative adversarial network: one part writes, a separate "integrity" part checks. Most of the talk is a live demo of generating tests for a 600-line project that had none, using them to protect a code change, then reviewing the change.
## Ideas the course can use
- Writer plus critic as a system design, not as a model design: "the concept of having two different components, one focused on generation and one that serves as the critic" [00:00:01]. (→ 41, → 42)
- Behavior coverage over code coverage: list the behaviors of the code (happy paths, edge cases, sub-behaviors), pick which to test. (→ 44)
- Order of work on old code with no tests: build the safety net of tests first, then make the improvements, then review before the PR. (→ 44)
- When a generated test fails, the model reads the failure and proposes a fix, in a loop. (→ 44)
## Evidence and numbers
- "around 200,000 installs" [00:01:50] (vendor, dated; weak).
## Against the course
- none found.
## Usable material
- Demo failure, first-hand: after a model-suggested change (swap the hash function) one test failed; he said "ignore that for now" and moved on [00:05:30]. A small example of a failing gate the operator skips.
- Demo: the review step found a forgotten API key in the code; the model flagged it as a security issue.
- Pitch; the end of the talk is personal and not course material.
