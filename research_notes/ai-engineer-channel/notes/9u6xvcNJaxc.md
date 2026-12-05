# The 4 Patterns of AI Native Development — Patrick Debois
- id: 9u6xvcNJaxc · url: https://www.youtube.com/watch?v=9u6xvcNJaxc · date: unknown · minutes: 14
- speaker / org: Patrick Debois, independent adviser (DevOps)
- substance: 4
- lessons: 42, 53
## Gist
Four shifts in what a developer does once agents write code: from producer to manager, from implementer to someone who states intent, from delivery to discovery of what to build, and from output to captured knowledge. Each shift moves the developer toward another role (operations, architect and QA, product owner, data engineer). He notes this is what good senior developers already do.
## Ideas the course can use
- Four shifts as a map of the human's job: manage, specify, discover, remember. A neat spine for the "role of the person" lessons. (→ 53, → 42)
- Review load grows when generation gets cheap: "we didn't do the thinking anymore so now we have to do the thinking work in the review, so our cognitive load is going up" [00:01:32]. (→ 48)
- New ways to review: a summary with yes or no, step-by-step review for many files, a diagram of what changed instead of text; editors that adapt to the review at hand. (→ 41, → 48)
- Review can be relaxed by risk: auto-commit with heuristics that accept low-impact changes. (→ 48)
- Checkpoints in a long run so a person can jump in at a point and regenerate from there rather than review the whole run. (→ 45)
- Constraints like a manager: lock a file, set permissions per agent, watch cost of a long run ("almost $10") [00:04:50]. (→ 47, → 14)
- Specification grows from a markdown file in the prompt, to task lists with a plan, to tools centred on functional, technical and security requirements, with code hidden. (→ 28)
- Discovery: build several prototypes cheaply and choose; even customers could generate their own interface on top of a product. (→ 5)
- Feature memory: record which features were tried and dismissed, plus decisions, so nobody retries them; agent proposes "save this as knowledge" during the flow. (→ 53, → NEW: factory memory of decisions and dead ends)
## Evidence and numbers
- "roughly 300 tools now in our landscape" [00:12:58] (his own catalogue; dated; weak).
## Against the course
- none found. The idea that the specification replaces the code view may conflict with a lesson that says the human still reads the work; he says only "maybe we don't see the code too much anymore".
## Usable material
- Non-code: knowledge capture from incidents and onboarding applies to any team.
- Explanation prompt: "Why does cheaper generation raise the cost of review?" Sample: someone still has to do the thinking, now at review time.
- No failure story.
