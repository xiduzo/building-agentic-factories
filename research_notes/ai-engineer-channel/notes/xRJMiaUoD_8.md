# The Sweet Side of the Bitter Lesson — Thariq Shihipar, Independent
- id: xRJMiaUoD_8 · url: https://www.youtube.com/watch?v=xRJMiaUoD_8 · date: not in meta (2026 CODE Summit) · minutes: 19
- speaker / org: Thariq Shihipar, independent (formerly Anthropic)
- substance: 3
- lessons: 8, 24 (also 7)
## Gist
A reflective talk on what he got wrong. Agents do not need Bash, React or one fixed way of working; below the "jagged frontier" the models are smooth and can do the same thing in many formats. The year was about industrializing software ("software factories"); the next is a renaissance that needs human taste and control. His own fix for vibe coding: keep a human-readable spec folder that reads like English and drives the engine code.

## Ideas the course can use
- Jagged frontier versus smooth interior: capability at the edge is uneven, but tasks below it work in any format (HTML, React, JSON). So choice of format and tool is yours. (→ lesson 24)
- Today's harness habits may be remnants of training, not rules: "Bash is all you need" and "React is all you need" were wrong. (→ lesson 24)
- Roles like "your job is to QA the model" may fade as models get smarter; the ideal model need not verify. He keeps a human check against spec and goals. (→ lesson 24; tension with 7, 26)
- Vibe coding loses the human: the model silently makes many choices (does the rock go through the wall?), so you no longer know what the product does. (→ NEW: hidden decisions in delegated work)
- Fix: two layers. An engine layer the agent owns, and a readable "human" layer the person reads and edits, at a density where reading is enough to know what happens. A spec that is itself a small language. (→ lesson 8, NEW: readable spec layer)
- Industrial revolution and renaissance at once: factories make output cheap, but every bit of taste adds value. (→ module 10)

## Evidence and numbers
- Land-or-water map test: one model gives a blurry map, a newer one "almost perfect" [00:09:57] (attributed to a post he mentions; a visual, not data)
- "the perfect model you can imagine won't need to really verify its work" [00:08:35] (opinion)

## Against the course
- Lesson 7 and 26 teach checks and stop rules. He says verification and review roles may fade as models improve. Frame as a guess that ages, the way lesson 24 already treats harness parts. He also says he would still check against the spec.

## Usable material
- Diagnosis: a game character "throws a rock" and nobody wrote down what happens when a wall is summoned; the first wrong place is the unwritten choice.
- Explanation prompt: what choices did the agent make for you that you cannot see?
- Non-code: a campaign agent picks the audience and tone silently; a readable brief layer exposes them.
