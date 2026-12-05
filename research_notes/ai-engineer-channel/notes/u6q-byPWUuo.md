# From Ambient Documentation to Clinical Intelligence - Chaitanya Asawa, Abridge
- id: u6q-byPWUuo · url: https://www.youtube.com/watch?v=u6q-byPWUuo · date: unknown (not in meta) · minutes: about 20
- speaker / org: Chaitanya Asawa, engineering lead for clinical decision support, Abridge
- substance: 4
- lessons: 44, 53, 56, 58, new (judging answers with no single right answer; cheap gates before heavy models)
## Gist
Abridge started with clinical notes (the "pajama time" doctors spend after work) and extends to billing support, trial matching and decision support, all built on the doctor-patient conversation. In healthcare quality, latency and cost are all "hard mode". The useful parts are how they check answers that have no single correct reply, and how they keep cost down with small specialised models and cheap gates that wake larger ones.
## Ideas the course can use
- Evaluation is "the operating system": internal benchmarks before building, tests on real cases, staged rollout (trusted alpha group, beta, A/B at scale), then continual monitoring. (→ lesson 56, 58)
- Expert-calibrated judges: clinicians' judgement is encoded into judge models so non-experts can still move fast and hill climb. (→ lesson 56, 58)
- Small generator-verifier gap: when checking is as hard as answering, you cannot just ask a model to check. Instead use rubrics: two physicians write rubric elements independently, a third merges, a fourth checks, then a judge compares the agent's answer to rubric elements. (→ NEW: rubric as a gold standard where no single right answer exists; → lesson 56)
- Several judges, each a different signal: quality, safety, boundary and adversarial, tone and style. (→ lesson 56)
- Online signals: how clinicians edit the note, thumbs, stars, free text. The edit is feedback. (→ lesson 58)
- Break one big job into small specific workflows, one small trained model per note section; "we don't need frontier level intelligence for every problem". (→ lesson 44, 53)
- Cheap gate wakes a heavy model: listen for the order cue, then match the order. (→ lesson 44, NEW: gating by cost)
- Right to win against stronger general models: own data and a focus they lack. (→ minor)
- Context for a decision: record data, the live conversation, guidelines and journals. (→ lesson 53)
## Evidence and numbers
- Note-writing "takes like two hours a day", often after work [00:07:05] (fact candidate: documentation burden; speaker claim, needs source).
- Notes product "300 of the largest health systems" in two to three years [00:04:37] (company claim).
- "100 million medical conversations a year" run rate [00:18:08] (company claim).
- Admin costs in healthcare up over decades while productivity has not [about 00:06:30] (speaker cites economists; no figure).
## Against the course
- none found. Backs an eval-heavy view; the course should note a rubric beats a single golden reply.
## Usable material
- Explanation prompt: write three rubric elements for a good answer to a question that has many right replies (for a report, a lesson plan or a campaign brief).
- Prediction: for each stage (cue, order match, sign-off) which model size and which human gate?
- Diagnosis: judge model agrees with itself and misses harm; fault is a verifier as weak as the generator.
- Part of the talk is company story and a video demo.
