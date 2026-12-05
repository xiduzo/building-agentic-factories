# Product

What we build, for whom, and what is out of scope. Read this before you
propose a change or name something. Entry point: [AGENTS.md](../../AGENTS.md).

**Status: proposed on 2026-12-04.**

## What it is

Building Agentic Factories (working title) is a free, visual, step-by-step
course on how work gets built by agents: from one model call, through one
reliable agent, to a factory that turns requests into delivered work, and what
lies past that. Each lesson is an animated figure the learner steps through,
with short text and live numbers. Each fix in a lesson causes the next
problem.

The course is one ladder, in one order, for everyone who works with
agents: engineers, designers, marketers, product owners, finance. There
are no paths per discipline. Some lessons matter more to one reader than
to another, and that is fine: the course builds up, and each lesson
leans on the ones before it. The working title is an open decision.

**The promise.** After the course a learner can design, diagnose and
defend a factory for work that they know. The course builds the mental
model. It does not teach the learner to code a factory, and it has no
coding labs. Each module names its outcomes: what the learner can do after
it (`course.ts`, shown on the course map).

The course differs from others in three ways:

- It shows the factory as a system, with queues, costs and failure modes,
  not as a tool to install.
- It is vendor-neutral. Product names sit in a dated side layer.
- The learner can break a factory in a simulator, with no API key.

The reasons are in the research report:
[`reports/Software factory curriculum research.md`](../../reports/Software%20factory%20curriculum%20research.md).

## People

| Role              | Who                                                        | May do                                                             |
| ----------------- | ---------------------------------------------------------- | ------------------------------------------------------------------ |
| learner           | anyone who opens the course; signed in or not              | read every lesson, use the simulator, keep progress in the browser |
| signed-in learner | a learner with an account                                  | the same, and progress on every device                             |
| author            | a person or an agent who writes a lesson in the repository | open a pull request; the gates and a reviewer decide               |

There is no admin screen. Content changes through pull requests.

## The course

Seven levels and ten modules of fifty-nine lessons.
`packages/curriculum/src/course.ts` is the source of truth. The structure
comes from the research.

| Level | Rung                       | Module                                         |
| ----- | -------------------------- | ---------------------------------------------- |
| 0     | Chatbot                    | 01 The model call                              |
| 1     | Agent                      | 02 From chat to agent · 03 Context engineering |
| 2     | Supervised agent           | 04 The harness · 05 Proving the work           |
| 3     | Unattended agent           | 06 Long-running agents                         |
| 4     | Orchestration              | 07 Many agents                                 |
| 5     | Factory                    | 08 The factory line · 09 Trust at volume       |
| 6     | Whole factories and beyond | 10 Whole factories                             |

- Every learner sees the same lessons with the same numbers. Nothing
  filters or reorders the course.
- A lesson explains with examples from more than one kind of work where it
  can, so it does not read as written for engineers only.
- A lesson that is planned shows on the course map as planned, without a
  link.

First release: modules 01 to 03, one capstone lesson (55, an issue-to-PR
factory for a small team) and the first version of the simulator.

## Capabilities

| Capability     | What it covers                                                                       |
| -------------- | ------------------------------------------------------------------------------------ |
| `curriculum`   | levels, modules, lessons, steps, facts and their sources                             |
| `stage`        | drawing a scene and moving from one scene to the next                                |
| `player`       | walking through a lesson: steps, keys, a link to any step, predictions and exercises |
| `practice`     | the factory simulator: dials in, a run out, a link to share it                       |
| `progress`     | what a learner completed, in the browser and across devices                          |
| `search`       | finding a lesson, a step or a term                                                   |
| `identity`     | sign-in and the account                                                              |
| `localization` | interface text and translated lessons                                                |

How a learner practises, decided on 2026-12-05 after two outside reviews
(the reasons and the sources are in
[`reports/Course improvement plan 2026-12-05.md`](../../reports/Course%20improvement%20plan%202026-12-05.md)):

- **Recall on the main path.** Every lesson but the first opens with
  questions about earlier lessons. An optional review tab would stay unused.
- **Explanations.** The learner writes an answer, then compares it with a
  sample answer and ticks criteria. Nothing grades the text.
- **Diagnoses.** The learner finds the part of the figure where the work
  first went wrong.

Module 05 is the first slice with explanations and a diagnosis. The other
modules follow after a test with learners.

Later, not designed yet:

- a cheatsheet per level, and a challenge-first path for experienced
  learners;
- a mixed checkpoint at the end of each module, from the recall questions;
- less guidance in the higher levels (the learner supplies the missing
  part, then decides alone);
- missions in the simulator and capstones that the learner builds. The
  simulator must become stronger first;
- a validator in the browser that suggests which criteria an explanation
  meets. It must need no key, send nothing out of the browser and stay a
  suggestion that the learner can overrule;
- a test with about five learners, with a diagnosis one week later.

## Settled scope limits

- The course makes no model call. Nothing in it needs an API key or costs
  money to run.
- The whole course is free and open without an account.
- Nothing ships as a placeholder. A tab exists when the thing behind it
  works.
- We copy nothing from the reference site: no text, code, drawing or look.
- A claim with a number, a date or a product name has a source and a review
  date. A claim nobody could read first-hand or second-hand is not
  published.
- The server stores an account and its progress, nothing else.
- We write no browser or E2E tests.

## Sources of truth

| For                         | Source                                    |
| --------------------------- | ----------------------------------------- |
| Words                       | [`GLOSSARY.md`](../../GLOSSARY.md)        |
| The application's behaviour | `openspec/specs/<capability>/spec.md`     |
| The course's order          | `packages/curriculum/src/course.ts`       |
| A lesson                    | its `.lesson.ts` file                     |
| A fact                      | `packages/curriculum/src/facts.ts`        |
| The API                     | the oRPC contract in `packages/contracts` |
| Background and reasons      | `reports/`, `research_notes/`             |
