# Your Agent Doesn't Need an LLM for Every Decision - Raymond Weitekamp, OpenProse
- id: hFNbPmzzcEs · url: https://www.youtube.com/watch?v=hFNbPmzzcEs · date: not in meta (2026 AI Engineer event) · minutes: 52
- speaker / org: Raymond Weitekamp, OpenProse (own research project; ends with a product teaser)
- substance: 3
- lessons: 8, 44 (also 24)
## Gist
A "decision model" (fast "System One" model) can only pick among options, not write text. He asks what if reasoning were many small decisions, and sketches recursive decision models: code keeps the context, slices it, and a decision can call another decision down to a depth limit. A decision model pairs with a generative model like yin and yang: decisions converge, generation diverges. Half the talk is a personal audio-control demo and a voice-computer project.

## Ideas the course can use
- Generation diverges, decisions converge: someone must still choose what ships. (→ lesson 8, NEW: converge versus diverge)
- A decision model "makes judgments, not decisions; your code makes the decision" (a view he quotes and agrees with). Judge picks from options the code lists. (→ lesson 8, 44)
- Rule: context stays outside the model; code slices it per call. (→ module 3)
- Tree search by small choices: instead of showing 12,000 product categories at once, choose the next sub-category layer by layer. (→ lesson 8)
- Decision as a tool (router, compaction, tool-call gate) versus decision as the root that calls a language model only when needed. (→ lesson 8, 44)
- Shared "map" interface: named options with a short description and a function; the decision model points, the generative model adds new entries (for example "movie time" = TV on + lights off). (→ NEW: shared option list between judge and writer)
- Arbiter: run many fast models in parallel, but one gate decides which result may change state; many may read, one writes. (→ module 7, many agents)
- Trust built over time: a small model learns from a teacher model; a second layer decides when to trust it. (→ lesson 24)

## Evidence and numbers
- Shopify-style category tree of "12,000 product categories" used in a vendor cookbook [00:17:40] (demo; no result figures)
- Demos: a first-person shooter and a map layer composed; a factory game; a smart home; each shown as video, without measured results. Treat as illustrations.
- Drum and voice demos reach about 45 ms response [last third of talk] (his own demo).

## Against the course
- Lesson 8 (workflow or agent): talk adds a third kind of step, a fast judge inside fixed flow. It says "no generative model at all" can be enough for games and browsers; that is his claim, not tested here. Lesson 44 (stations): fits the view that code handles mechanics.

## Usable material
- Non-code: sorting a document by outline (title, section, paragraph) with a choice at each level.
- Prediction: when two fast judges disagree on one state change, what stops a clash? (a gate that lets one write).
- Skim note: long personal and music sections hold nothing general.
