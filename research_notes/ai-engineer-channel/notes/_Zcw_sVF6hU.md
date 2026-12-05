# The Friction is Your Judgment — Armin Ronacher & Cristina Poncela Cubeiro, Earendil
- id: _Zcw_sVF6hU · url: https://www.youtube.com/watch?v=_Zcw_sVF6hU · date: unknown (meta.json has no date; speaks of "12 months" with agents) · minutes: 19
- speaker / org: Armin Ronacher (open-source author) and Cristina Poncela Cubeiro, Earendil (a small company about AI tooling)
- substance: 4 (practical, honest account of why review fails when output is cheap, and of mechanical rules plus targeted human gates)
- lessons: 19, 48 (also 36)
## Gist
Agents made output cheap and fast, so expectations rose and people stopped thinking. Review is skipped or rubber-stamped, because makers now outnumber those who can carry responsibility. They propose two answers: shape the code base so an agent can read it and be fenced by mechanical rules, and set up review so that machines catch mechanical faults and the person is "woken up" only for changes that need judgment. Friction is where judgment sits, so keep some on purpose.
## Ideas the course can use
- Speed turns into pressure: when everyone uses the tool, the time saved becomes a higher baseline, and thinking time disappears. (→ lesson 19)
- Production now outruns review: every engineer produces many times more than they can review; non-engineers now ship too; the responsible people are fewer than the producers. (→ lesson 19, 48)
- Agents optimise for "code that runs": they add silent fallbacks (read a config, fall back to defaults) that hide failure for hours. Humans feel bad writing that; agents do not. (→ lesson 19, 36)
- Locally sensible, globally muddled: an agent is fine in a small, well-bounded task and loses the whole shape in a product with many interacting parts. Libraries suit agents better than products. (→ lesson 16, 48)
- "Make the code base legible to the agent": modules; clear main steps; no hidden magic; one place for each kind of thing; unique names so a search returns one result. Enforce with mechanical rules, such as banning bare catch-all error handlers. (→ lesson 36, 48)
- Split review output in two: faults the agent can fix itself, and "human call-outs" where a person must think (database migrations, permission changes, new dependencies). Know in advance which changes always get a human. (→ lesson 19)
- Friction by design: service-level objectives exist to force the question "do we need this reliability, can we staff it?" Steering needs friction. (→ lesson 19)
- Agents are good at reproducing a customer's reported fault and at exploring product directions; poor at system architecture and reliability. (→ lesson 48)
## Evidence and numbers
- "Building with or on agents for a good 12 months" [00:01:51] (context only; no measurement)
- No measured numbers; claims are experience.
## Against the course
- If lesson 19 or 36 suggests a checker agent can replace most review, they say mechanical checks handle mechanical faults only; judgment calls stay with a person. Mostly consistent.
## Usable material
- DIAGNOSIS: a service silently falls back to default config and writes wrong records for two hours. First wrong place: the fallback hid the failure.
- DIAGNOSIS: a 5,000-line change is approved because it is too big to read. First wrong place: the unit of review.
- PREDICTION: output per person doubles but reviewers stay the same; what happens to the review queue and to rubber-stamping?
- LEVER: share of changes sent to a human versus the share the agent fixes alone.
- Non-code: a campaign agent that quietly substitutes a default audience when a list fails to load.
