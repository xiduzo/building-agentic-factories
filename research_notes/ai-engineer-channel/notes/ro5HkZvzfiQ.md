# The LLM Triangle: Engineering Principles for Robust AI Applications - Almog Baku
- id: ro5HkZvzfiQ · url: https://www.youtube.com/watch?v=ro5HkZvzfiQ · date: unknown (pre-recorded; early 2025 or late 2024) · minutes: 26
- speaker / org: Almog Baku, consultant and community founder (generative AI, Israel)
- substance: 4
- lessons: 8, 26
## Gist
Four parts: the model, the engineering techniques, the data, all guided by a standard operating procedure (SOP) borrowed from factories. Treat the model as a bright but inexperienced intern: write the expert's steps down, then build the flow from them. Mix model steps with plain code. Scope autonomous agents with clear borders. Transcript has no sentence breaks; times are estimates.
## Ideas the course can use
- SOP as the design source: interview the expert, write the steps, find "hidden cognitive jumps" the expert makes without noticing, draw it as a graph (loops included). This is a non-code design method. (→ lesson 8)
- The model is like a package-wrapping intern: smart, agreeable, no experience in your task; tell it exactly what to do. (→ lesson 8)
- "LLM-native architecture" = split the SOP into steps; some steps model, some plain code (for example convert HTML to markdown before the model sees it). Code stays deterministic. (→ lesson 8)
- Agent = model plus prompt template; an autonomous agent = agent plus tools plus freedom to plan. (→ lesson 8)
- Trade-off: autonomous agents are quick to write and creative, but hard to debug and quality varies; crafted flows are predictable and debuggable but cost much to build. Advice: scope autonomy inside clear borders so the worst case is hedged. (→ lesson 8)
- Model choice: match to task difficulty, cost, latency, data available. "Start with the big model, collect data, understand, then optimise incrementally", fine-tune late. (→ lesson 26)
- The model sees one text; a template glues the parts. More data is not better: real work has many needles in a haystack. Show, do not tell: few examples teach a label style ("consumer electronics" not "gaming console"); pick the best five to seven examples per case. (→ lesson 26)
- "Native-language" programming: prompts are code too. (→ lesson 26)
## Evidence and numbers
- "LLM-native applications are 10% sophisticated models and 90% hard experimentation and data-driven engineering work" [~00:01:30] (speaker says "I just made this up": do not use as fact)
- "five or seven" examples [~00:23:00] (fact candidate: how many few-shot examples; weak)
## Against the course
- Doubts the vendors' needle-in-haystack fix ("I don't really believe them") because real tasks hold many needles. Prefers big model first, which differs from Albada's and Bahidika's "small model plus harness".
## Usable material
- No failure story. Strong non-code method: landing-page builder and encyclopedia writer built from an expert's SOP. Explanation prompt: why interview an expert for hidden jumps? Prediction: few-shot examples change the label the model gives.
