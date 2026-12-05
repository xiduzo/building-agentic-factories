# Course improvement plan, 2026-12-05

Two outside reviews of the course export (one by ChatGPT, one by Gemini)
gave the same verdict: the course teaches a learner to understand agentic
factories, and does not yet make the learner design or diagnose one. This
report holds what we took from the reviews, the evidence, what is built
and what waits.

## What the reviews said, and what we did with it

| Review point | Verdict | What we did |
|---|---|---|
| Recognition, not production: every check is a multiple choice or a control with one target | Right. All 186 predictions had options and all 169 levers had one goal | Explanations and diagnoses (below) |
| Nothing comes back: no retrieval after a delay | Right | Recall questions on the main path |
| No stated learning outcomes | Right | Outcomes for each module, on the course map |
| The same micro-structure in every lesson, also at the highest levels | Right | Later: less guidance per level |
| Capstones are narrated, the learner decides nothing | Right (lesson 55 says "you make the decisions", and the lesson makes them) | Later, with the simulator |
| Add coding labs with real model calls | Refused. The promise is a mental model, not code, and the course makes no model call | The promise is now in PRODUCT.md |
| Make lessons longer | Refused. Add practice around a lesson, not length | — |
| "Lesson 1 has an exercise that contradicts itself" | False alarm: the export printed the goal as "Look for: no". The content rules already refuse a lever that opens on its goal or cannot reach it | — |
| "A schema makes a wrong shape impossible" is too absolute | Already covered: the next step of lesson 4 names the gaps (length limit, refusal) | — |
| "Attention budget" reads as a mechanism | Right | Lesson 2 now says that the budget is a picture, not one known mechanism |
| "A model only writes text" ignores images and sound | Right | Lesson 5 says that text is the working case |
| Add a glossary of the subject's words | Open. `GLOSSARY.md` holds the words of the application, not of the subject | Later |

Gemini read a file that was cut off at lesson 42, so its remarks on modules
08 to 10 are guesses.

## The promise

After the course a learner can design, diagnose and defend a factory for
work that they know. The course builds the mental model. It has no coding
labs.

## What is built

1. **Outcomes.** Each module in `course.ts` names what a learner can do
   after it. The course map shows them.
2. **Recall questions.** Every lesson holds two questions about itself that
   stand alone. A lesson opens with the questions of the lessons one, five
   and thirteen places before it. They are on the main path, the learner
   can go past them, and the browser keeps how the learner did.
3. **Explanations.** A step can ask for an answer in the learner's own
   words. The sample answer shows only after the learner wrote something.
   The learner ticks criteria. Nothing grades the text and it stays in the
   browser.
4. **Diagnoses.** A step can hold a fault to find. Every part of the figure
   is a suspect, a wrong part gets a clue, and the text of the step waits
   until the learner finds the fault or goes on.
5. **The first slice, module 05.** Four explanations (lessons 25, 27, 28
   and 30, on the recap) and one diagnosis (a new step in lesson 31).
6. **Two precision edits** (lessons 2 and 5).

## What waits

- Explanations and diagnoses in the other nine modules, after a test of
  module 05 with learners.
- A mixed checkpoint at the end of each module, drawn from the recall
  questions.
- Less guidance in the higher levels.
- Missions in the simulator and capstones that the learner builds. The
  simulator is not good enough yet to carry part of the course.
- A validator in the browser for explanations (see below).
- A test with about five learners, with a diagnosis one week later.

## A model in the browser as a validator

It is possible: a small model can run in the browser with no key and no
server, and some browsers ship one. We did not build it now, for four
reasons:

- **Size and reach.** A model that runs on WebGPU is a download of several
  hundred megabytes or more, and many phones and office laptops cannot run
  it. A model that the browser ships exists in few browsers. The task must
  work without it in both cases.
- **A small judge is a weak judge.** The course teaches that a reviewer is
  a filter and that you trust a judge only as far as it agrees with a
  person. A small model that marks a right answer wrong does more harm
  than no mark.
- **The learning is in the comparison.** The evidence is for writing an
  answer and comparing it with a sample. A verdict from a machine can
  replace that comparison.
- **Scope.** PRODUCT.md says that the course makes no model call. A model
  in the browser keeps the reasons for that rule (no key, no cost, nothing
  leaves the browser), but it is still a change to the rule.

The task is built so that a validator can be added: the criteria are data.
A validator would suggest ticks, and the learner would keep the last word.

## The evidence

The figures come from abstracts and summaries that two research agents
read on 2026-12-04, not from the full papers. Check a figure before you
quote it.

| Change | What the evidence says | Source |
|---|---|---|
| Recall questions | Practice testing beats restudy (g about 0.5 to 0.7). Spaced retrieval beats massed retrieval (g = 0.74). Multiple choice works when the wrong options are plausible | [Rowland 2014](https://pubmed.ncbi.nlm.nih.gov/25150680/), [Adesope 2017](https://doi.org/10.3102/0034654316689306), [Latimier 2021](https://link.springer.com/10.1007/s10648-020-09572-8), [Little & Bjork](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2017/01/LittleBjorkMC2014.pdf) |
| On the main path, not a tab | An optional retrieval tool in an open online course had no measurable effect, and most learners did not use it | [Davis 2018](https://dan7davis.github.io/papers/Davis_JLA2018.pdf) |
| Explanations | Prompted self-explanation helps (g = 0.55). Self-grading is not a valid score, but to write and compare still helps | [Bisra 2018](https://doi.org/10.1007/s10648-018-9434-x), [Sitzmann 2010](https://www.Gwern.net/doc/psychology/cognitive-bias/illusion-of-depth/2010-sitzmann.pdf) |
| Diagnoses | Finding the error in a worked case adds learning, mostly on a later test. Learners like it less | [McLaren 2015](https://rd.springer.com/chapter/10.1007/978-3-642-33263-0_18), [Husain & Shankar on the first failure](https://hamel.dev/blog/posts/evals-faq/why-is-error-analysis-so-important-in-llm-evals-and-how-is-it-performed.html) |
| Less guidance later | Guidance that helps a beginner stops helping, or harms, as knowledge grows | [Kalyuga 2007](https://www.doi.org/10.1007/S10648-007-9054-3) |
| No free sandbox | Discovery with no guidance is worse than plain instruction (d = -0.38). Guided discovery is better (d = 0.30) | [Alfieri 2011](https://www.fisme.science.uu.nl/publicaties/literatuur/2011_alfieri_discovery_learning.pdf) |
| A task in each module, not one final project | Median completion of open online courses is about 13% | [Jordan 2015](https://dx.doi.org/10.19173/irrodl.v16i3.2112) |
| Easy lessons feel like learning | Learners in active classes learned more and felt that they learned less | [Deslauriers 2019](https://pubmed.ncbi.nlm.nih.gov/31484770/) |

Patterns from other courses that fit the later work, with no model call:
a goal checked on the result and not on the steps
([Learn Git Branching](https://github.com/pcottle/learnGitBranching)), several
measures with no single best answer
([Zachtronics](https://gamedeveloper.com/design/postmortem-zachtronics-industries-i-spacechem-i-)),
a run with a hidden cause and a debrief
([the Beer Game](https://web.mit.edu/jsterman/www/SDG/beergame.html)), and
review at fixed, growing delays
([Execute Program](https://www.executeprogram.com/spaced-repetition)). No
agent course that we could check offers diagnosis of a run to people who do
not code and have no key.
