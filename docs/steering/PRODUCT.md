# Product

What we build, for whom, and what is out of scope. Read this before you
propose a change or name something. Entry point: [AGENTS.md](../../AGENTS.md).

**Status: proposed on 2026-12-04.**

## What it is

Building Software Factories (working title) is a free, visual, step-by-step
course on how software gets built by agents: from one model call, through one
reliable agent, to a factory that turns tickets into merged changes, and what
lies past that. Each lesson is an animated diagram the learner steps through,
with short text and live numbers. Each fix in a lesson causes the next
problem.

The course has one ladder and several paths. Every path starts with the
same foundation and then follows one discipline: software engineer,
designer, marketer, product owner, finance. The working title names only
the first of these; the name is an open decision.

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

Seven levels and ten core modules of fifty lessons, plus one branch module
per discipline. `packages/curriculum/src/course.ts` is the source of truth.
The core structure comes from the research. The branch modules are a
proposal that no research backs yet.

| Level | Rung                       | Module                                         |
| ----- | -------------------------- | ---------------------------------------------- |
| 0     | Chatbot                    | 01 The model call                              |
| 1     | Agent                      | 02 From chat to agent · 03 Context engineering |
| 2     | Supervised agent           | 04 The harness · 05 Proving the work           |
| 3     | Unattended agent           | 06 Long-running agents                         |
| 4     | Orchestration              | 07 Many agents                                 |
| 5     | Factory                    | 08 The factory line · 09 Trust at volume       |
| 6     | Whole factories and beyond | 10 Whole factories                             |

### Paths

| Path              | Follows                                                                 |
| ----------------- | ----------------------------------------------------------------------- |
| Software engineer | every core module, 01 to 10                                             |
| Designer          | the foundation, then "Design with agents"                               |
| Marketer          | the foundation, then "Marketing with agents"                            |
| Product owner     | the foundation, "Product ownership with agents", three factory lessons  |
| Finance           | the foundation, "Finance with agents", two lessons on control and audit |

- The foundation is the set of lessons on every path: the model call, tools
  and the loop, instruction files, skills, guardrails, approval, checks,
  review, and the lethal trifecta. A foundation lesson uses no word of one
  discipline and needs no knowledge of code.
- A path does not copy a lesson. One lesson can be on many paths.
- The ladder (levels 0 to 6) is the same for every path. Only the work on
  each rung differs.
- A lesson that is planned shows on the course map as planned, without a
  link.

First release: modules 01 to 03, one capstone lesson (47, an issue-to-PR
factory for a small team) and the first version of the simulator.

## Capabilities

| Capability     | What it covers                                                                    |
| -------------- | --------------------------------------------------------------------------------- |
| `curriculum`   | levels, modules, lessons, steps, facts and their sources                          |
| `stage`        | drawing a scene and moving from one scene to the next                             |
| `player`       | walking through a lesson: steps, keys, a link to any step, predictions and checks |
| `practice`     | the factory simulator: dials in, a run out, a link to share it                    |
| `progress`     | what a learner completed, in the browser and across devices                       |
| `search`       | finding a lesson, a step or a term                                                |
| `identity`     | sign-in and the account                                                           |
| `localization` | interface text and translated lessons                                             |

Later, not designed yet: a cheatsheet per level, spaced review of earlier
lessons, a challenge-first path for experienced learners.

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
