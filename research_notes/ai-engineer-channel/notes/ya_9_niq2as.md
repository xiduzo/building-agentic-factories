# Your LLM Ran Out of Knowledge — Now What?
- id: ya_9_niq2as · url: https://www.youtube.com/watch?v=ya_9_niq2as · date: unknown (2025) · minutes: 13
- speaker / org: not named in transcript (a risk and security management practitioner)
- substance: 3
- lessons: 15 (better fit: 12, 14, 11)
## Gist
Models are strong where there is plenty of written, well-structured material (code, maths, law). In fields where expertise lives in people's heads (corporate negotiations, geopolitics, his own field of risk and security) there is little text to learn from. He proposes giving the model expert rules of thumb, as one would to a bright new graduate. A front step matches the problem type, restates it in a standard format, then loads the matching rule set; a person reviews the output. Early-stage prototype, not benchmarked.
## Ideas the course can use
- "Practitioners don't write things down": the missing knowledge is wisdom, not facts; so retrieval will not find it. It has to be written by experts first. (→ lesson 14, 15, NEW: capturing tacit know-how before an agent can use it)
- Rules of thumb for a domain, written in firm "must / must not" form that can be checked ("three or more independent pieces of evidence"), work better than vague advice; output can be inspected for rule use. (→ lesson 12, 14)
- Route first: a classifier step picks the problem type, picks the rule set, standardises the input; the speaker found tool-calling for this unreliable and used a longer matching prompt instead (one anecdote). (→ lesson 15, 39)
- Split rule sets by topic so the prompt does not get unwieldy. (→ lesson 12, 11)
- Human expert stays in the loop; the machine produces dozens of options to review faster. (→ lesson 53)
## Evidence and numbers
- None. "First results are very positive" [00:11:50], no measurements.
## Against the course
- Mild: calls the method different from retrieval (lesson 15). Rules injected up front are a context/instruction-file matter. Also the rule-following check was read by the author from output text; not independently verified.
## Usable material
- Non-code: negotiation and geopolitical strategy; risk assessment. Good for the course's non-code promise.
- Explanation prompt: "Why can a model write good code but not negotiate well? What would you hand it?" 
- Prediction: "Where does a new graduate and a model both fall short, and what fixes it for each?"
