# Gadgets: Personal app vibe coding that is actually safe — Kenton Varda, Cloudflare
- id: RmS5s6Wbin4 · url: https://www.youtube.com/watch?v=RmS5s6Wbin4 · date: unknown (2026) · minutes: 19
- speaker / org: Kenton Varda, lead engineer of Cloudflare Workers
- substance: 4
- lessons: 22, 18, 52, NEW
## Gist
If every user has an agent that edits their own app, then bugs in agent-written code are normal, and safety has to come from the environment instead of from code review. His "gadgets" are small apps, one per document, whose client and server both run in sandboxes that can only talk to each other. Then "there is no security bug you can have in this code that matters." Demo failed to reach the network; the project was held back from release.
## Ideas the course can use
- Design so that bugs do not matter: assume the generated code is wrong or hostile and make the box small enough that it cannot leak. This is the core idea of lesson 22 stated as a design goal. (→ 22, → 18)
- Two sandboxes that talk only to each other: the interface runs with no cookies and no outside access, and the only channel is messages to its parent; the server code runs with no outside access either. (→ 22)
- The platform owns the sharing and access rules, so the generated app cannot get them wrong. Move the security-critical part out of what the agent writes. (→ 18, → 52)
- One unit of work per instance (one gadget per document), so a share or a leak covers only that one. A blast-radius choice. (→ 52)
- Users ask the agent to add the feature they need; the agent read the app's code and added strikethrough, centring and a paste-in drawing box. (→ NEW: software customised by each user, not by one developer's backlog)
- The feature backlog story: requests go into a tracker, developer wants a rewrite with a plug-in system, years pass. (→ NEW: why one shared product cannot fit everyone)
- Office-suite model: many small documents of the same kind; a blueprint is a gadget's code without its data, shared so others can start their own. (→ NEW)
## Evidence and numbers
- "no security bug you can have in this code that matters" [00:15:20] (a design claim by the builder, not tested in the talk)
- Runs on an open runtime with "no containers" and "no database" [00:16:20] (product detail, skip)
- Release held: the CTO said "I don't think this is yeet material" [00:17:50] (a human gate on release, an anecdote)
## Against the course
- Lesson 18 and the "review" lessons assume someone checks what the agent produces. He argues for not needing to, provided the box is tight. Nuance for lessons 29 and 49: some work can be gated by the box, not by review.
- The demo failed, so nothing is shown running. Claims are design arguments.
## Usable material
- Non-code: a person with no engineering role has an agent add a feature to their own slide-deck tool.
- Prediction: the agent adds a paste-in SVG box that can hold script; does it matter, given the sandbox? (no).
- Explanation prompt: why is it safer to let the platform own the sharing rules?
