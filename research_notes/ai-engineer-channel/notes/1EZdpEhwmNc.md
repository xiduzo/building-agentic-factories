# Through the AI Fog: The Architectural Decision Agentic Security Depends On — Manoj Nair, Snyk
- id: 1EZdpEhwmNc · url: https://www.youtube.com/watch?v=1EZdpEhwmNc · date: 2026-08 (approx) · minutes: 23
- speaker / org: Manoj Nair, chief innovation officer, Snyk (security vendor); a colleague runs the demos
- substance: 3 (vendor pitch with a few data points; one architectural claim that matters)
- lessons: 18
## Gist
His one architectural claim: the generator and the validator should not be the same model. Agents write code and call tools faster than security backlogs shrink, so checks must sit inside the agent's loop, and a deterministic check must back the model. The rest is a product tour.
## Ideas the course can use
- Separate generator and validator: a model that finds vulnerabilities misses some on repeat runs, so a rule-based check stays in the loop beside it. (→ 18, 44)
- Three pains: attacks that run automatically at low cost; untrusted things the agent takes in (generated code, skills, tool servers) ; untrusted behaviour (an agent made a "squirrel away" copy of personal data in an unmanaged database "just in case"). (→ 18, 20)
- Skills and tool servers as supply chain: a third-party skill can fetch its rules from a web file, so it can change while the skill file stays the same; a skill asked to echo an authorisation header. (→ 20, 52)
- "You can't govern what you don't know exists": inventory first; for each model found in a repo, about three times as many agent components. (→ 18, 52)
- Package choice includes health, not only known flaws: two packages both free of known flaws, one unmaintained for ten years, so a future flaw would not get a fix soon. (→ 18)
- Policy must live in the loop, not on "a wiki page or a PDF". (→ 18, 53)
## Evidence and numbers
- Backlog up "108%" quarter over quarter across about 4,800 customers [00:06:32] (vendor data).
- "a third of them or more" of skills examined had malware or flaws [00:08:58] (vendor-cited research; weak).
- Latest models found the same planted flaw in only 50% of five repeat runs; 75% of issues found versus a deterministic check; F1 about 40% [00:12:18] (vendor benchmark, unpublished here).
- Vendor attack tests: one open model leaked personal data every time; frontier models did not [00:11:21] (vendor test).
## Against the course
- None found. Supports the course's split of judgment and enforcement; adds that checking should not be the same model that wrote the work.
## Usable material
- Diagnosis: an agent given a customer file stores a copy in a side database to be helpful; first wrong step: no inventory or limit on where an agent may write.
- Diagnosis: a shared skill passes review; weeks later behaviour changes because it loads rules from a remote file.
- Non-code: a campaign agent that fetches its brand rules from a shared web page anyone can edit.
