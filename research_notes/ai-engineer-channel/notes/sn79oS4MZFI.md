# Case Study + Deep Dive: Telemedicine Support Agents with LangGraph/MCP - Dan Mason
- id: sn79oS4MZFI · url: https://www.youtube.com/watch?v=sn79oS4MZFI · date: unknown (not in meta) · minutes: 116
- speaker / org: Dan Mason, Stride (custom software consultancy), client Aila Science
- substance: 4
- lessons: 56, 7, 49, 51
## Gist
A text-message agent walks patients through a home medical treatment. It replaced human operators who pushed buttons on a console. A "virtual operations associate" agent proposes a reply and state changes. A second "evaluator" agent scores confidence and complexity. Below a threshold, a human approves, edits by chat, or rejects. The humans become supervisors of agents instead of button pushers. A long Q&A follows.

## Ideas the course can use
- Work moves from "human does each step" to "human reviews the exception": the operators see about one in ten exchanges and approval takes as long as the old button push. Capacity gain is "an order of magnitude, not a precise measure". (→ lesson 48, 56)
- Escalation score mixes two things: how sure the model is, and how complicated the case is. Complexity (several state changes at once, duplicate messages, a changed time zone) lowers the score even when the model feels sure, because "LLMs are very hard to convince that they're wrong". Do not trust self-rated certainty; score observable risk. (→ lesson 49, 7)
- The review threshold is a dial the owner sets: set it to 100 and a human sees everything ("clicking approve all day"); lower it to get scale. Set per business, not by the model. (→ lesson 49; lever idea)
- Process knowledge lives in documents the domain owner edits (approved wording, a blueprint of phases, a Q&A list), not in code. A physician's assistant co-owns it in a shared document; a new treatment came from one prompt to a coding agent with no code change. (→ lesson 56; → NEW: process as editable document)
- The agent may read state and change only some fields; it cannot rewrite past sent messages or change the patient source. Tight write permissions on state. (→ lesson 9)
- Retry in the loop: a malformed tool call is deleted from the history and the model is told to try again; leaving it in made the model invent results. A model that ends its turn silently is told it must say something. (→ lesson 6, 7)
- Fresh start each patient message; only a compressed state (messages, rationale, confidence) is saved, not the model's working thread. Exception: human feedback resumes the same thread. New messages invalidate an in-flight run; wait a few seconds to batch rapid texts. (→ lesson 45)
- Privacy by omission: the model sees first name only, no phone number; it sits behind a private network. (→ lesson 52)
- Evals: replay old human conversations; an LLM judge with a loose rubric asks "is anything completely busted"; dates must be normalised or the same test fails next week. No unit tests for the agent code, evals instead. (→ lesson 51)

## Evidence and numbers
- "we think it's something like 10x... roughly 10x more people" [00:16:10] (fact candidate: capacity gain claim, speaker's own estimate, still being measured)
- Threshold 75, example score 70 stops for review [01:07:03] (illustrates a threshold dial)
- "the average cost to generate a single message somewhere in the 15 to 20 cent range" [01:25:00]; about 10 to 15 thousand tokens per turn, cached.
- Most complex conversation about 150 texts [00:23:33].
- "a few thousand lines of Python and a few thousand lines of prompt" [00:10:26].
- Cheaper model failed on time arithmetic; a model without visible reasoning was rejected for transparency [00:44:43, 00:59:10].

## Against the course
- Lesson 51/7: the speaker admits the evaluator probably adds little ("we're also skeptical about it") and self-evaluation is weak. Nuance for any lesson that praises a second agent as judge.
- No loop of independent checks exists here; the complexity rule is rule-like but lives in a prompt, not a station (lesson 44).

## Usable material
- Diagnosis: the model malforms a tool call, then invents the blueprint it never read; the first wrong step is the kept bad message in the history.
- Lever: review threshold from 0 to 100; show human load against error escape.
- Prediction: patient says "my stomach hurts" instead of answering; what should the agent do? (answer, then ask again).
- Non-code: a clinic's treatment plan as an editable document.
