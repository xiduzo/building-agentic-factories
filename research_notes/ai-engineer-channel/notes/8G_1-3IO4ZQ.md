# WTF Is the Context Layer? The Missing Infrastructure for Production Agents — Prukalpa Sankar
- id: 8G_1-3IO4ZQ · url: https://www.youtube.com/watch?v=8G_1-3IO4ZQ · date: n/a (not in meta) · minutes: 21
- speaker / org: Prukalpa Sankar, Atlan (data and context vendor)
- substance: 3
- lessons: 11, 12, 13, 15, 16, 38
## Gist
Models got smarter much faster than the business knowledge they can reach, so agents fail on simple business questions. She follows one analyst ("Maya") to show what a new hire needs: facts, expertise, norms. Her team went from single-purpose agents, to one shared store of skills and definitions, and now asks for a "GitHub for context": versions, owners, dependencies, tests.
## Ideas the course can use
- Performance = intelligence x context. The model is one factor; "situated knowledge" is the other, and it hardly moved. (→ lesson 11)
- Three kinds of context a human analyst uses: knowledge (what "this week" and "drive-thru time" mean), expertise (a diagnostic playbook), norms (who asks, how to answer). A good split for "what goes in". (→ lesson 11, → lesson 13)
- Failure story: one agent per task, each on its own island. Marketing changed positioning; the sales agent still pitched the old one. Nobody could tell if model, agent or context was wrong. (→ lesson 16, → NEW: shared context between agents)
- Context sprawl: each agent keeps its own memory, so there is no single version of the truth. Sales and finance give two revenue numbers; agents will do the same. (→ lesson 16, → lesson 12)
- Context trapped in the tool: the team moved through five agent products in 12 months and the context stayed stuck in each one. Argues for context outside the agent product. (→ lesson 10, → lesson 12)
- Skills depend on skills: a market skill feeds a positioning skill feeds a battle-card skill. When one learns, downstream ones break or drift. Needs owner, approver, versions. (→ lesson 13, → lesson 14)
- Learning loop: an agent reads traces and proposes skill changes; a human approves or rejects. (→ lesson 14, → lesson 31)
- Start by mining business systems for how things connect, not by writing docs. (→ lesson 15)
## Evidence and numbers
- "Only 10% of job performance variance is explained by IQ" [00:02:49] (claim about people, no source given; weak fact)
- "1 out of 5 AI use cases actually make it to production"; "56% of CEOs say zero financial benefit" [00:02:24] (unsourced; do not use without a source)
- "about 300 skills and 40 agents" in one team in six months [00:14:16] (one company's size; illustrates sprawl)
- "Secrets hardcoded in .env files", people downloading public skill repos [00:14:30] (anecdote on skill supply risk)
## Against the course
- Lesson 12 says instruction files are advice. She argues the shared store should be managed like code (owners, versions). Extends, does not contradict.
- Vendor pitch: closing asks for company "brains" from her firm.
## Usable material
- Diagnosis: two agents give different answers to one question. Learner finds the part where the definition diverged (a stale positioning skill, not the model).
- Prediction: a skill changes upstream; which downstream outputs go stale?
- Non-code example: a burger-chain analyst asked why drive-thru time rose.
- Explanation prompt: list what a new analyst must learn that no model benchmark measures.
