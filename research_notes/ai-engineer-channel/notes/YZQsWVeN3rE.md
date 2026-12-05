# Design Patterns for AI Trust: Juries, Libraries, and Agent Tiers
- id: YZQsWVeN3rE · url: https://www.youtube.com/watch?v=YZQsWVeN3rE · date: n/a · minutes: about 17
- speaker / org: Alex Bauer, Upside (go-to-market data company)
- substance: 4
- lessons: 49 (also 26, 48)
## Gist
A non-engineer's view on trust in agents for go-to-market work (marketing, sales, revenue). Core thesis: manage agents like people. Give the why (commander's intent), scaffold what the agent must know, and use a panel of independent reviewers when no single right answer exists. Examples are not code.
## Ideas the course can use
- Commander's intent: tell the agent why, not only what. Agents tend to micromanage themselves, so pull them back to the why. (→ lesson 26)
- Do not "YOLO" a big job: first write anchor assets (product capabilities, personas, with citations back to sources), then let the agent run. Define structure first. (→ lesson 26)
- Librarian pattern: before answering a business question, the agent asks a store of company knowledge (definitions, past failed queries) for just-in-time context. Example: "quarter" is not the calendar quarter; "pipeline" means stage two or later. A plausible wrong answer comes from missing definitions. (→ lesson 26, 49)
- Jury and judge: when there is no empirically correct answer, several independent analysts each give an evidence-cited opinion; a judge treats them as input, weighs reasoning quality, and widens the jury if there is no consensus. The judge does no research. (→ lesson 49, 48)
- Persona reviewers: agents that play each audience review the work on demand. (→ lesson 48)
- Agent tiers: a weak harness or small model on an important task cannot be fixed by prompts; use a tier with sub-agents, plan mode, tool support, file edit. (→ lesson 49 or NEW: matching the model and harness to the stakes)
- The trust problem: an agent says "here you go" with a wrong answer that looks right. (→ lesson 49)
## Evidence and numbers
- Old way: website rebuild by several marketers, a designer, consultants and a web team took "2 months" [00:09:00 approx.]. Anecdote.
- Attribution took "2 years" to get close [00:13:00 approx.]. Anecdote.
- No data on how well a jury works; all claims are practice.
## Against the course
- none found. The jury differs from a single reviewer: independence is the point. Check that lessons on review say that reviewers must not see each other's work.
## Usable material
- Diagnosis: asked "how much pipeline in Q1?", the agent used the calendar quarter and the created date. First fault: the step that skipped the definitions store.
- Prediction: five independent analysts disagree widely; what should the judge do (widen the jury, escalate)?
- Non-code throughout: marketing site, revenue reporting, attribution.
- Explanation prompt: why does the judge not do its own research?
