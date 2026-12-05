# Stop Doing Agent Archaeology on Your Team's Code
- id: Enn9dVrRXAo · url: https://www.youtube.com/watch?v=Enn9dVrRXAo · date: unknown (meta empty) · minutes: 19
- speaker / org: Richard Feldman, Delta
- substance: 2 (a product demo around one good idea)
- lessons: 46, 12
## Gist
When a person hands work to a teammate, the teammate gets a branch and maybe a transcript, and has to rebuild the reasoning, which he calls "agent archaeology". His fix is a tool where the conversation with the agent and the code changes live in one shared thread that teammates and agents can join. Most of the talk is a product demo.
## Ideas the course can use
- The handoff gap: issue text, commits and a transcript lose the rationale and the dead ends. The puzzle with missing pieces. (→ lesson 46)
- Reasons live in the conversation: a decision made in chat, a meeting or Slack does not reach the next agent unless it is captured in the same place. (→ lesson 12: instruction files carry only what someone wrote; → NEW: handoff between people)
- A side question in the thread becomes part of the agent's context, so the agent knows how deep a decision was ("a deep question or just a quick yes"). (→ lesson 46)
- A newcomer asks the agent for an overview of the thread instead of reading it all. (→ lesson 46)
- Sub threads isolate context and tangents from the main one. (→ lesson 34)
## Evidence and numbers
- "we do all our stand-ups in Delta, which is usually like 30 40 people at a time" [00:14:49] (vendor claim)
- "we actually have stopped using pull requests" [00:16:59] (one team's practice; contrasts with the course)
## Against the course
- Lesson 12 says instruction files are advice. This talk's answer to missing context is shared transcripts, not better files. Lesson 12 does not discuss transcripts as memory. The claim that a team can drop pull requests conflicts with lessons that treat review as a gate (lesson 48).
## Usable material
- Diagnosis: a handoff on Monday; the new person repeats an approach the first person dropped; find the step where the reason was lost.
- Non-code: a campaign brief passed to a colleague on holiday, with the rejected ideas missing.
- Explanation prompt: "What does a branch name not tell the next person?"
