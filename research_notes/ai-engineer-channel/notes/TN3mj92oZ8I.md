# Building Self-Improving Agent Software Factories - Suraj Gupta, Warp
- id: TN3mj92oZ8I · url: https://www.youtube.com/watch?v=TN3mj92oZ8I · date: unknown (not in meta) · minutes: 12
- speaker / org: Suraj Gupta (transcript spells "Siraj"), harness lead, Warp
- substance: 3
- lessons: 58, 45, 44, 47
## Gist
Three ways a factory can improve itself: an outer-loop agent that watches an inner-loop agent and rewrites its skill (a procedure file) through a pull request a human reviews; a persistent fact memory per agent that agents fill and humans can edit; and model routing by class of task. Concrete, small, with the human review step kept.

## Ideas the course can use
- Inner and outer loop: the inner agent does the work (triage of new issues); the outer agent reads its decisions plus feedback (thumbs, comments from users and staff) and edits the inner agent's skill. (→ lesson 58)
- Skills go stale: people give feedback, agents learn in runs, and the written procedure drifts from practice. (→ lesson 58, 45)
- Changes to the skill arrive as a pull request, tracked in version control and reviewed by a person, "so this outer-loop agent doesn't make a mistake and ultimately cause your triage agent to perform worse". Self-change is gated. (→ lesson 58, 49)
- Memory as a fact store per agent: extract facts, learnings and outcomes from runs; a later run reuses a past root cause and saves tokens re-gathering context. Each memory shows its source run, so a person can delete a bad one ("a local maximum I don't want"). Memory can be wrong and needs review. (→ lesson 45, 58)
- Route by task class: cheap model for simple triage and CI fixes, rules per class (migrations, docs, UI). Expensive default for everything "becomes prohibitively expensive". (→ lesson 47, 4)
- Routing is "more of an art than a science" today; they try several models on the same prompt ("best-of-k") to learn which class suits which model; customer-owned evals are next, not built. (→ lesson 51, 58)

## Evidence and numbers
- "about a million active users" of the product [00:00:23] (vendor claim)
- Memory demo: agent reported it used five memories to speed up a run [00:07:56] (single demo, no measured gain)
- "UI tasks are really well done with" a cheaper model, so no need for the top one [00:12:05] (vendor claim, no numbers)

## Against the course
- Lesson 58 ("unproven"): matches; no before-and-after result is given for any of the three loops. The talk itself calls routing an art.
- Nothing contradicts lessons 45 or 47.

## Usable material
- Diagnosis: triage agent keeps asking users for the wrong details; clue: skill text written months ago, feedback in comments; fault: no loop from feedback to the skill.
- Diagnosis: agent reuses a wrong "root cause" from memory; first wrong step is a memory written from a single run with no review.
- Prediction: if the outer agent can merge its own skill edit with no review, what breaks first?
- Non-code: a support-ticket sorter whose instruction sheet is updated from agent-agent feedback with a manager's sign-off.
