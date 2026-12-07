# Building Agentic Factories: agent guide

Read this before you change code or a lesson. The aim is that CI enforces
every rule here: a rule that a machine does not check gets broken.

**Status on 2026-12-04: the foundation is built, the server is not.** The
section "What exists today" says which parts are real. The steering
documents describe the target; where the code is not there yet, that section
says so.

## What exists today

| Part                                                          | State                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| ------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `packages/scene`                                              | built: model, kit, `plan`, `frame`, `toSvg`, flat and isometric projection                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| `packages/curriculum`                                         | built: schema, content rules, fact registry (one file per module under `src/facts/`), course order, all fifty-nine lessons of the ten modules                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `packages/simulator`                                          | built: a first factory model with ten dials, all defaults are assumptions                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `apps/web`                                                    | built: home page, course map, shadcn/ui screens with a manual-style token layer, isometric figures built from shared blocks with react-isokit (see them all on `/kit`), lesson player with recall questions, explanations and diagnoses, Practice, a glossary page (the subject words of `GLOSSARY.md` with their blocks and product examples), progress and the learner's own answers in the browser, prerendered pages. The built course opens only the lessons up to `CHECKED_UNTIL` in `course.ts` and shows the rest as "being made"; the development server opens them all |
| `apps/server`, `packages/api`, `packages/auth`, `packages/db` | as Better-T-Stack made them. Not yet the slices of [ARCHITECTURE](docs/steering/ARCHITECTURE.md); no `packages/contracts` yet                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| Sign-in                                                       | the scaffold's email and password screens. The identity change replaces them                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Not started                                                   | search, localization, progress sync, the tools layer, exercises, OpenSpec, generators                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |

Guardrails that run today: G1 to G5 (`bun run lint:arch`), G7, G9, G10 and
G12 to G14 (`bun run test`), G18 (the build prerenders with no server). The
rest of the table is the target. G3 checks imports only, not yet the "no
logic" part. G10 refuses any digit in lesson text; it cannot see a product
name.

## Product

Building Agentic Factories (working title) is a free, visual course on how
work gets built by agents, from one model call to a whole factory. The work
can be software, and just as well a report, a campaign or a lesson plan. A
learner steps through animated figures and can break a factory in a
simulator. The course makes no model call. [GLOSSARY.md](GLOSSARY.md) has
the one word we use for each thing and the words to avoid.

## Steering documents

| Read                                                           | Before you                                                                                |
| -------------------------------------------------------------- | ----------------------------------------------------------------------------------------- |
| [GLOSSARY.md](GLOSSARY.md)                                     | name a type, a field, a message or a spec term                                            |
| [docs/steering/PRODUCT.md](docs/steering/PRODUCT.md)           | propose a change, or need the roles, the capabilities or the scope limits                 |
| [docs/steering/ARCHITECTURE.md](docs/steering/ARCHITECTURE.md) | add or change a package, a lesson field, a scene part, a simulator dial or a server slice |
| [docs/steering/TECH.md](docs/steering/TECH.md)                 | add a dependency, a script or a configuration variable; scaffold the project              |

`TESTING.md`, `FRONTEND.md` and `WORKFLOW.md` come with the scaffold. A
detail lives in one steering document only.

## Stack

Bun monorepo (Turborepo + Bun workspaces), scaffolded with Better-T-Stack.

| Path                  | What                                                                      |
| --------------------- | ------------------------------------------------------------------------- |
| `apps/web`            | TanStack Start. Prerenders the course, plays lessons, runs the simulator  |
| `apps/server`         | Hono + oRPC + Better Auth: accounts and synced progress                   |
| `packages/scene`      | the scene model, the transition engine and the SVG renderer. Pure         |
| `packages/curriculum` | the lesson schema, the lessons, the fact registry, the course order. Pure |
| `packages/simulator`  | the factory simulation. Pure and deterministic                            |
| `packages/contracts`  | oRPC contracts (zod): the API source of truth                             |
| `packages/db`         | Drizzle schema and SQL migrations                                         |
| `packages/ui`         | shadcn/ui component library and the design tokens                         |
| `packages/config`     | tsconfig, Biome and dependency-cruiser presets                            |
| `tooling/guardrails`  | the guardrail scripts for code and content                                |

## Rules that hold everywhere

- **The course runs in the browser.** Learn and Practice make no API call
  and work with the server off.
- **A lesson is data.** One `.lesson.ts` file, built with `defineLesson`,
  with no logic in it.
- **The course builds a mental model.** A learner must be able to design,
  diagnose and defend a factory, not code one. A lesson makes the learner
  produce something: a prediction, a lever with a goal, an explanation, a
  diagnosis. Every lesson holds two recall questions for later lessons.
- **A step holds the full scene.** The engine derives the transition. Nobody writes a tween.
- **There is one course, in one order.** No paths per discipline, no
  filter. `course.ts` gives every lesson its place and its number.
- **The interface is shadcn/ui.** Screens compose components from
  `packages/ui`; the look is tokens in `apps/web/src/index.css`. Do not
  write a custom component where a shadcn one exists.
- **Part ids are stable inside a lesson.** The engine matches parts by id.
- **Lesson and step ids never change** once published. Links and progress
  use them.
- **The scene engine and the simulator are pure.** No React, no DOM, no
  network, no clock, no unseeded randomness.
- **The simulator does not draw.** The web app maps its state to a scene.
- **A claim that ages is a fact** with a source and a review date. Product
  names stay out of narration and figures.
- **The server** holds accounts and progress. Use cases take their
  dependencies as an argument and return a `Result`.
- **Progress only grows**, except through reset.
- **We copy nothing** from the reference site.
- **We write no browser or E2E tests.**

Details: [ARCHITECTURE](docs/steering/ARCHITECTURE.md).

## Guardrails

Code:

| #   | Rule                                                                                                                                                         | Checked by                              |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| G1  | `packages/scene` and `packages/simulator` import nothing outside themselves                                                                                  | dependency-cruiser                      |
| G2  | `packages/curriculum` imports only `packages/scene` and zod                                                                                                  | dependency-cruiser                      |
| G3  | A `.lesson.ts` file imports only `define-lesson`, the kit and `facts`, and holds no `Date`, `Math.random`, loop or function body                             | dependency-cruiser, a convention script |
| G4  | `apps/web` imports only contracts, ui, scene, curriculum and simulator of our code                                                                           | dependency-cruiser                      |
| G5  | `features/learn`, `features/practice` and `features/stage` import no API client and call no `fetch`                                                          | dependency-cruiser, Biome               |
| G6  | Server slices: domain imports only the kernel; application never imports adapters; only `adapters/out` imports the database; only `main.ts` creates adapters | dependency-cruiser                      |
| G7  | Strict TypeScript, no `any`, no `!`, exhaustive `switch`                                                                                                     | typecheck, Biome                        |
| G8  | `openapi.json` matches the contract; every error code is in the catalogue                                                                                    | a contract check                        |

Content:

| #   | Rule                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | Checked by                     |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------ |
| G9  | Every lesson passes the schema: a known chapter per step, one callout, at most three paragraphs, word limits, a recap as the last step                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          | the curriculum test            |
| G10 | A number, date, price or product name in a lesson is a `fact(...)`, and every fact has a source                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | a content script               |
| G11 | A `fast` fact or lesson was reviewed in the last 90 days                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | a content script, also nightly |
| G12 | Part ids are unique in a scene; a link joins two parts that exist; a diagnosis has its fault and clues at parts of the scene and does not highlight the fault; a lesson has two recall questions; the length of the right option of a question does not give it away, no option points at another, and each option but the right one has a reason, as wrong or as right in part; a written flow leaves no message out: each message starts where the last one arrived, but for a new sender, more work for the part that holds it, and a write to a context or a repository; a history that an app saves to has a link back to that app; an agent links to a model only as "runs on"; the agent block first shows in the step that says what it is; a part named a judge is a judge or an agent, and one named a guardrail or a limit is a guardrail; no link joins two parts on a diagonal of the grid, where it would run straight up the page through a name | the curriculum test            |
| G13 | The same configuration and seed give the same run; a recorded run a lesson uses still matches                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   | the simulator test             |
| G14 | The first frame of every step matches its snapshot                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | the scene test                 |
| G15 | A published lesson id or step id is never removed or renamed                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | a script against `main`        |
| G16 | Interface text comes from the message files; a translated lesson has no key the English lesson lacks                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | a localization script          |

Process:

| #   | Rule                                                     | Checked by       |
| --- | -------------------------------------------------------- | ---------------- |
| G17 | Every spec scenario has exactly one test, which names it | a trace script   |
| G18 | A build needs no database, no server and no network      | the CI build job |

Never weaken a gate to get green.

## Commands

Use Node 26 (`.nvmrc`) and Bun.

| Command             | What                                                                        |
| ------------------- | --------------------------------------------------------------------------- |
| `bun run dev:web`   | the course on :3001. It needs no server and no database                     |
| `bun run dev`       | web and server (the server needs `bun run db:start`)                        |
| `bun run fix`       | format and lint-fix                                                         |
| `bun run check`     | format and lint, without fixing                                             |
| `bun run lint:arch` | the import boundaries (G1-G5)                                               |
| `bun run typecheck` | type check every package; it also builds and prerenders the web app         |
| `bun run test`      | every test: scene, curriculum, simulator, player, progress                  |
| `bun run ci`        | all of the above                                                            |
| `bun run course:md` | write the whole course to `COURSE.md` (not in git), for a reader or a model |

After a deliberate change to a drawing, update the snapshots with
`bunx vitest run -u` and look at the difference before you commit it.
The research in `reports/` and `research_notes/` is not formatted or linted.
