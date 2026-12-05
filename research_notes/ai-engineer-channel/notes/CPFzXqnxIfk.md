# Scaling Enterprise AI: Platform Challenges Beyond MCP — Utkarsh Shrivastava, Netflix
- id: CPFzXqnxIfk · url: https://www.youtube.com/watch?v=CPFzXqnxIfk · date: unknown (2026) · minutes: 28
- speaker / org: Utkarsh Srivastava, Netflix (internal agent suite for 10,000+ employees)
- substance: 5
- lessons: 10, 52 (also 31, 12, 15, 39)
## Gist
Connecting every data source through connectors did not make answers right. Two connectors both answered "how many people watched the fight", one with an average, one with the peak, and both were correct. The tool picked one silently and trust eroded. The fix is not a better model but ownership, evals in CI, and rules for who decides which source wins.
## Ideas the course can use
- Iceberg: the AI tool is the tip. Below: harness (swappable), enterprise skills and connectors, human in the loop. Spend time below. (→ lesson 10, 13)
- "Every connector, every tool that you add is another way for the agent to choose wrong." More connectors raises wrong-pick risk. (→ lesson 10, 15)
- Three collisions: same word, different meaning ("watched"); overlapping scope (two tools both claim to know); nobody owns it. A model cannot settle company vocabulary. (→ lesson 10, 12, NEW: when two sources disagree)
- Three judges: owners decide ahead (evals fail and mail the data-owning team, exposing double ownership); evidence decides facts, not recency or tenure; intuition (who is asking, most likely meaning). (→ NEW: source conflict rules)
- Fallback, not rule: when unsure, show both answers labelled. A chat agent may ask "what did you mean"; a long-running agent should pick one stated assumption and go on. (→ lesson 39, 16)
- Evals: start with 20 to 50 cases drawn from real failures; run on each commit that adds a skill, plugin or connector; run across every model offered, since a suite passing on one model can fail on another. (→ lesson 31, 52)
- Success signs: fewer hard conflicts, routing accuracy on a benchmark rerun on every change, fewer fallbacks and retries. (→ lesson 31)
- Stakes by action type: read (wrong number, trust dips), reversible write (update a shared dashboard; need observability and rollback), irreversible (company-wide email, earnings deck). (→ lesson 52)
- Access by role as a first step, set at the platform where the query starts, then relaxed as needs show. (→ lesson 52)
- Open problems: who owns the authoritative entity; how to retire a connector (no teardown); when sharing is worth the coordination cost. (→ lesson 46)
## Evidence and numbers
- Rollout "to more than 10,000 employees" [00:00:30] (fact candidate: enterprise scale)
- Analytics connector answered "12.4 million", transactional "nearly 12 million" for the same fight [00:05:30]
- Q&A: routing order first analytics then transactional, later reversed: transactional first, since "not all the information traveled to your analytics connector" [00:23:00]
## Against the course
- Lesson 10 likely treats connectors as access. This adds: connection is not agreement. Add the conflict case.
## Usable material
- DIAGNOSIS (first-hand): two users asked the same question weeks apart and got 12.4 million then nearly 12 million. Fault: routing step picked a connector silently; both sources were right for different definitions. Clues: new connector added between the two asks; the word "watched". Not highlighted: the answer is "correct" at both ends.
- Prediction: "A new connector is added. Which breaks first: the old answers or the new tool?" Lever: add connectors, watch conflict count with and without evals.
- Non-code: finance and talent teams both claim "financially relevant talent data".
