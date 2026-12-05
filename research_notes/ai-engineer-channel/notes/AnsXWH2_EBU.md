# How Anthropic Merges 30,000 Code Changes a Day
- id: AnsXWH2_EBU · url: https://www.youtube.com/watch?v=AnsXWH2_EBU · date: n/a · minutes: 19
- speaker / org: Manish Kapur (Sonar, a code-quality vendor) and Addy Osmani (Anthropic), in conversation
- substance: 3
- lessons: 48, 40 (also 49, 54, 53)
## Gist
A talk-show format about who verifies a software factory. Osmani says agent first-pass review that tries the product like a user, hooks that fix on edit, taste written into shared instruction files, and people checking the agent's evidence let Anthropic go from about 2,500 to 30,000 merged changes a day. Kapur argues for layered checks and "autonomy is earned". They split factories into lights-on (a person applies judgment) and dark (a person only sets intent).
## Ideas the course can use
- Lights-on versus dark factory is a spectrum; most teams sit in between ("light with dark corners"). (→ lesson 54)
- Give the agent a way to verify: end-to-end run in a browser, linting, video or screenshots as evidence; people check evidence, not diffs. (→ lesson 48, 30)
- Layers of verification: fixed checks (security bugs), agent review (logic and intent), supply-chain check; each layer catches a different kind of fault. (→ lesson 49)
- Verification in every loop: inside the agent loop, in CI, in maintenance. (→ lesson 44)
- Code confidence is scarce once writing is cheap. (→ lesson 48)
- Label agent-written changes; accountability stays with a named owner who started the run. (→ lesson 53)
- Worries at companies: hundreds of agents nobody tracks; agent identity, permissions, sandbox. (→ lesson 52)
- "Safe to merge when you have full confidence or have mitigated as much as possible." (→ lesson 49)
## Evidence and numbers
- CI data: about 59% more throughput, yet "three in 10" merge attempts fail [00:02:14] (attributed to a CI vendor).
- Anthropic: about 2,500 changes a day in May to about 30,000 [00:06:00 approx.]; first-pass review by Claude [00:06:41]. Self-reported.
- Sonar survey (about 1,000 developers): 84% say faster to production; only 31% reach production without review [00:08:58]; the second is read oddly by the host. Treat as weak.
- Software factories today 5%, expected 34% [00:10:09] (survey; ages fast).
## Against the course
- Mild tension with lesson 54 if it frames light and dark as two types; they say it is a spectrum and most are not dark.
- Vendor co-host promotes layered scanning; keep neutral wording.
## Usable material
- Prediction: "an agent opens the PR: when is it safe to merge?"
- Explanation prompt: what evidence would you need from an agent to approve a UI change without reading code?
- Non-code: a report agent attaches its source checks and a rendered copy.
