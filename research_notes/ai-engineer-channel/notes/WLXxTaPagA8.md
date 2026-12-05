# Every Solo Agent Builder Eventually Reinvents a Worse Version of CI/CD - Sumaiya Shrabony
- id: WLXxTaPagA8 · url: https://www.youtube.com/watch?v=WLXxTaPagA8 · date: unknown · minutes: 11
- speaker / org: Sumaiya Shrabony, independent builder of a 19-skill content agent system
- substance: 5
- lessons: 44
## Gist
Her system makes content, not code, and has seven handoffs. She says anyone who builds agents alone ends up rebuilding five software controls, in a fixed order, one failure at a time. Her main claim: the dangerous failure is not a bad output but a polished one that looks ready and should not ship. A gate that only warns is a suggestion; it must block.
## Ideas the course can use
- The five reinventions, in order: (1) a change upstream breaks something downstream, so you add output-shape checks (regression tests); (2) a scheduled job fails silently for a week, so you add alerts (monitoring); (3) one skill changes its output and three downstream break, so you validate at the boundary (contract tests); (4) an artifact looks done but must not ship, so you add a checkpoint before the "ready" folder (staging); (5) you cannot tell which step produced the bad output, so you log everything (audit trail). (→ 44)
- "Every single handoff is the place where the system can lie to you" [00:01:40]. Map the handoffs, pick the most expensive one (not the most complex), put the first gate there. (→ 44, → 37)
- The dangerous failure is the polished artifact: right sections, "ready" status, but the wrong voice, an unverified claim, or an old angle. Like shipping because the code compiled when the tests never ran. (→ 41, → 44)
- Five boring gates: output shape before save; voice or domain rules; verification (claims trace to a source); duplicate check; audit trail. (→ 44)
- "A gate which logs only warnings is not a gate. It's a suggestion." [00:09:34] (→ 44)
- Happy-path demos mislead: always show the three ways the agent lies. (→ 41)
- "Before you add another agent, add one boundary." (→ 44, → 37)
## Evidence and numbers
- "19 skill" system, "seven handoffs", "12 content pieces" per biweekly run [00:00:00] (her own system; not fact candidates).
- The invented example claim "reduce AI rollout rework by 37%" was used on purpose to show a number with an empty verification log [00:06:33].
## Against the course
- none found. It supports a lesson on gates; note that the course should say gates and checks apply to non-code factories, which this talk shows with content.
## Usable material
- Three ready-made DIAGNOSIS scenes, all non-code: (a) voice drift, a generic marketing paragraph saved because it had all sections and a ready status; (b) an unsupported specific number, with an empty verification log; (c) a new piece whose opening angle duplicates one from the history. Each: find the handoff where the work first went wrong (the missing gate before the publish-ready folder).
- A scheduled run that fails at 2 a.m.: "the final artifact alone is not enough; you need to know which gate failed and why" [00:08:04].
- Prediction: "A skill changes its output schema. What breaks?" (the three skills after it).
- Explanation prompt: "Why is a warning not a gate?"
