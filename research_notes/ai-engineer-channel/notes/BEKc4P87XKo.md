# Agentic Engineering: Working With AI, Not Just Using It — Brendan O'Leary
- id: BEKc4P87XKo · url: https://www.youtube.com/watch?v=BEKc4P87XKo · date: unknown (meta.json has no date; speaks of "now in 2026") · minutes: 27
- speaker / org: Brendan O'Leary, Kilo Code (a coding-agent product); earlier worked at GitLab
- substance: 3 (a tidy practitioner overview; most items are common advice, with a few good phrases and one useful story)
- lessons: 19, 53 (also 16)
## Gist
Treat the agent as a fast, well-read, often confidently wrong junior who lacks judgment about your business. The main skills are managing context (keep it small, relevant, isolated) and a research, plan, implement loop in which people spend their time on the first two phases. Agent setup has three buckets: roles (modes), always-on rules (a project readme for agents) and on-demand playbooks (skills).
## Ideas the course can use
- The junior who has read everything, has no ego, and no judgment about your context. "Technically correct and contextually wrong." (→ lesson 19)
- Research, then plan, then implement, each in a fresh session. The research phase uses a role that cannot write files; its output is a document a person reads and agrees with. "A bad line of research can be hundreds of lines of bad code." (→ lesson 19, 53)
- The plan file lists steps, how to verify each, and what is in and out of scope; a clear plan lets a smaller, cheaper model do the work. (→ lesson 53, 19)
- Human time is best spent at research and plan, not at implementation review. (→ lesson 19)
- Context faults: expensive (history is re-sent each turn), quality drops when the window is more than about half full, wrong turns stay in context and creep back, many always-on tool servers add overhead and confuse. Fixes: persist notes outside the window, select only what is relevant, compress, isolate by task or by parallel session, start fresh and ask the old session to write the hand-over. (→ lesson 16)
- Config in three buckets: role (mode), always-on rules (short), and on-demand playbooks. Keep the always-on file minimal. (→ lesson 16, 53)
- Autonomy setting is a personal dial: which tools may run alone (read, run tests) and which need approval; revisit as you learn. (→ lesson 19)
- Isolate your work from the agent's (separate branch or work tree) and review its result as a change request. (→ lesson 19)
## Evidence and numbers
- "90% of engineers are already using AI tools or have used them"; "maybe only half... on a regular basis" [00:00:00] (fact candidate: adoption; no source given, treat as weak)
- Quality can degrade "over about 50% full" context, which he calls the "dumb zone" [00:04:54] (speaker's rule of thumb, no measurement)
- One user reports gaining "more than 30%" of the day [00:03:08] (second-hand claim)
## Against the course
- A fixed "50%" threshold would be a fact with a weak source; do not put it in a lesson as a rule. Otherwise none found.
## Usable material
- Story (DIAGNOSIS candidate, non-code): a manager hands interns a wireframe that has joke fonts and placeholder icons; a working prototype comes back with exactly those. First wrong place: the spec did not say what mattered and what was a placeholder. Fits every work type.
- PREDICTION: skip research and ask for the feature straight away; what is the most likely first failure?
- RECALL: why does a wrong turn stay a problem even after you tell the agent to go back?
