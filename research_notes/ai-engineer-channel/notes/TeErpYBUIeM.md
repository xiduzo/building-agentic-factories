# The Self-Improving OSS Agent Stack — Marc Klingen, Langfuse
- id: TeErpYBUIeM · url: https://www.youtube.com/watch?v=TeErpYBUIeM · date: unknown (not in meta) · minutes: 17
- speaker / org: Marc Klingen, co-founder, Langfuse (tracing and eval vendor)
- substance: 4
- lessons: 31, 58 (also 49, 48)
## Gist
Teams move from improving an agent by hand to letting agents run most of the improvement loop. The human stays at the points that set direction: which examples count and what good means. The agent proposes fixes, runs them against the data set and returns the result. He shows a change-log writer agent that learned from human edit requests.
## Ideas the course can use
- The loop has levels, from the next token up to "what to fix". Humans stay in the loops that set the data set and the scoring, because those form the boundary the agent then optimises against. (→ lesson 58, 49)
- Risks of full automation: agents over-fit to a quirk that does not matter, and make more slop in the data set and the scorers. The human reviews what changes in the scoring, not every fix. (→ lesson 58, 31)
- Two ends of effort: all manual is high effort and high quality; all automated is low effort and may produce many tokens that make no sense; aim for low effort with a human at direction-setting. (→ lesson 58)
- The target moves: you assemble the plane while flying; error cases teach you what the task really is. (→ lesson 31, 58)
- Free signals from use: a human approving or asking for changes on a draft, or a customer swearing at the agent, can feed the loop with no extra labelling. (→ lesson 31, 58, → NEW: review feedback as training signal)
- Worked case: the writer was accurate but unclear, humans edited a lot, and it leaked internal jargon; the agent proposed a new scorer for customer language, a new version, and showed a gain on that scorer while the others held. (→ lesson 31, 58; non-code writing task)
- Safe to auto-merge the agent's change when it only opens proposals on a repo and never publishes. (→ lesson 49)
- Keep traces long and unsampled; agents read far more than humans. (→ lesson 31)
## Evidence and numbers
- None usable. He says traffic to the trace store shifted from write-heavy to read-heavy because agents read much more [00:14:39] (claim, no figure).
## Against the course
- Lesson 58 says what is unproven; this talk is a vendor view that the loop works for "best users", with no measured result. Use as a pattern, not as evidence.
## Usable material
- Diagnosis: scorer set by an agent that over-fits to one odd customer case; the first wrong point is the scorer proposal.
- Non-code: a change-log or newsletter agent improved by editors' change requests.
- Explanation: why should the human own the data set and the scorers, not the fixes?
