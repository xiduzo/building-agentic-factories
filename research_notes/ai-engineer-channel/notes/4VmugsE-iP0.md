# How We Took an AI Agent From 41% to 97% Accurate - Milind Sunil Shah, Brainbase Labs
- id: 4VmugsE-iP0 · url: https://www.youtube.com/watch?v=4VmugsE-iP0 · date: unknown (2026) · minutes: 13
- speaker / org: Milind Sunil Shah, Brainbase Labs
- substance: 5
- lessons: 51, 31
## Gist
A back-office agent that collects competitor pizza prices into a spreadsheet went from 41% to 97% accuracy over eleven versions, with cost per source halved and runtime cut from 129 to 71 minutes. Only instructions, skills and playbooks changed. The method has six steps: kickoff, ontology (a written glossary), benchmarks, narrow first agent, iterate, hand off.
## Ideas the course can use
- Kickoff agrees the win: the job, what the human signed off, time, cost, accuracy needed, who judges, what the agent must never do alone. (→ lesson 51; → lesson 31)
- "Ontology": define every term the agent needs, where each answer comes from and what to do when stuck. "If you don't write something down, the agent's going to guess." Rules came from real failures (record the checkout price, not the struck-out price; delivery is not takeaway; do promo math first; if unverifiable, log a gap, do not guess). (→ lesson 31)
- Benchmark from past analyst spreadsheets rerun on archived snapshots; where sites could not be archived, store browser screenshots from version one. (→ lesson 51)
- Three kinds of check: code (every ID cell replaced, price within 20% of last run), model judge on the trace (right item, right promo), agent judge that visits each flagged price to confirm the flag. (→ lesson 51; → NEW: agent as judge)
- "Version one's job is to be measured, not to be good." Start narrow (one app, one item, one city) then widen. Change one thing at a time; fix instructions before changing the model. (→ lesson 31)
- Hand off the whole loop, not just the agent: who runs it, reviews, turns corrections into rules and cases, decides when to ship. Analysts review exceptions only; each correction becomes a benchmark case. (→ lesson 51; lesson 49)
## Evidence and numbers
- "version one, 41% accuracy ... version 11, 97%"; "$2 per source to $1"; "129 to 71 minutes" [00:01:00-00:01:44] (customer case; vendor-reported)
- Baseline human work: an analyst spent 2 hours daily on the spreadsheet [00:03:00]
## Against the course
- none found. Supports "change one thing at a time" and "fix instructions before the model".
## Usable material
- DIAGNOSIS 1: agent opens a linked page, reads the highlighted section and stops; a cheaper deal sits lower on the same page. First wrong part: the instruction (no rule to read the whole page). 
- DIAGNOSIS 2: a promotions page with prices inside 26 images; the agent zoomed repeatedly, found the card at minute 13, kept verifying until stopped at minute 15. Fix: read the page text first, cap zoom. Cost fell over 50%.
- DIAGNOSIS 3: a finished-looking cell is wrong because the struck-out price was recorded instead of the checkout price.
- Non-code: pricing research for a marketing office. Lever: scope width vs accuracy at version one.
