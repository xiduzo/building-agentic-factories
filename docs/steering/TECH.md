# Tech

The stack, why we chose it, and how to scaffold it. Read this before you add
a dependency, a configuration variable or a script. Entry point:
[AGENTS.md](../../AGENTS.md).

**Status on 2026-12-04: scaffolded.** "What exists today" in
[AGENTS.md](../../AGENTS.md) lists what is built.

## Stack

We scaffold once with [Better-T-Stack](https://better-t-stack.dev/) and then
own the code.

| Layer              | Choice                                                                                                       | Why                                                                                                                                        |
| ------------------ | ------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Runtime            | Bun for every app, script and container image                                                                | one fast runtime and package manager                                                                                                       |
| Monorepo           | Turborepo + Bun workspaces                                                                                   | the pure packages build and test on their own, with a cache                                                                                |
| Frontend           | TanStack Start + TanStack Query                                                                              | lesson pages are prerendered and have real addresses; the player and the simulator run on the client                                       |
| Diagram            | our own engine in `packages/scene`, drawn as SVG                                                             | the engine is the product. A diagram library would decide what a lesson can show                                                           |
| Animation          | `requestAnimationFrame` in one component                                                                     | the engine computes frames; no animation library                                                                                           |
| Lessons            | TypeScript files checked by zod                                                                              | type-checked, reviewed in a pull request, and an agent can write one. No CMS and no MDX: a lesson is a list of scenes, not a page of prose |
| Simulation         | our own discrete-event simulator in `packages/simulator`                                                     | deterministic, no API key, the same result on every machine                                                                                |
| Backend            | Hono, as its own app                                                                                         | a small HTTP layer for sign-in and progress                                                                                                |
| API                | oRPC, contract-first, with zod                                                                               | typed end to end, and it emits OpenAPI                                                                                                     |
| Auth               | Better Auth                                                                                                  | accounts and sessions in-process                                                                                                           |
| Database           | PostgreSQL                                                                                                   | accounts and progress only                                                                                                                 |
| ORM                | Drizzle                                                                                                      | a typed schema and SQL migrations we can review                                                                                            |
| UI library         | shadcn/ui in `packages/ui`, Tailwind CSS                                                                     | the shell, the palette (`cmdk`), forms                                                                                                     |
| Localization       | Paraglide JS for interface text; JSON per lesson for lesson text                                             | compiled message functions; lesson text loads per lesson                                                                                   |
| Fonts              | Schibsted Grotesk (text and titles), Martian Mono (numerals and labels), from `@fontsource` packages         | served from our own site: no request to a font service                                                                                     |
| Figures            | `react-isokit` (MIT) draws the isometric figures; `packages/scene` stays the model and the transition engine | the stage maps scene frames to isokit boxes; its credit link is off                                                                        |
| Lint and format    | Biome with the Ultracite presets                                                                             | one fast tool                                                                                                                              |
| Architecture rules | dependency-cruiser                                                                                           | the import boundaries G1-G6                                                                                                                |
| Git hooks          | Lefthook                                                                                                     | the same gates as CI, run early                                                                                                            |
| Tests              | Vitest, fast-check (simulator properties), Testcontainers (Postgres), Testing Library + happy-dom            | see "Tests in short" in [ARCHITECTURE.md](ARCHITECTURE.md)                                                                                 |
| Specs              | OpenSpec                                                                                                     | one source of truth for the application's behaviour                                                                                        |

Not in the stack, on purpose: a model provider (the course makes no model
call), a job queue, a mail provider, a CMS, a browser test runner.

## Scaffold

This is how the project was made on 2026-12-04, with Better-T-Stack 3.49.3,
from the parent directory, so that it landed in this folder next to
`reports/` and `research_notes/`:

```bash
bun create better-t-stack@latest building-software-factories \
  --frontend tanstack-start --backend hono --runtime bun \
  --database postgres --orm drizzle --api orpc --auth better-auth \
  --payments none --addons turborepo ultracite lefthook --examples none \
  --db-setup docker --web-deploy none --server-deploy none \
  --directory-conflict merge --git --package-manager bun --install
```

- It needs Node `^22.22.2`, `^24.15.0` or `>=26`. The repository uses Node 26
  (`.nvmrc`).
- The Ultracite step of the CLI asks questions and cannot run unattended.
  We ran it afterwards: `bunx ultracite init --pm bun --linter biome
  --frameworks react tanstack vitest drizzle --integrations lefthook --hooks
  claude --type-aware -y`. It did not write an agent file; `AGENTS.md` is
  ours.
- The scope was renamed from `@building-software-factories/*` to
  `@factories/*`.
- Better-T-Stack adds addons to an existing project, not a backend, a
  database or auth. That is why the server is in the first scaffold even
  though the first release does not deploy it.
- The CLI names the packages after the project. Rename the scope to
  `@factories/*` (or the final name) in the first commit.

Added after the scaffold: the three pure packages, the dependency-cruiser
rules (`.dependency-cruiser.cjs`), Vitest and the root scripts. Still to
add: `packages/contracts`, the server slices, `tooling/guardrails`, the
generators and OpenSpec.

## Frontend

- Every interface element is a shadcn/ui component from `packages/ui`
  (style `base-vega`), added with the shadcn CLI and not edited by hand. A
  screen composes them; it does not define a button, a card, a badge or a
  list row of its own. If no component fits, add one from shadcn first.
- The look is a layer of tokens in `apps/web/src/index.css`, nothing else:
  colours, fonts, corners (square) and shadows (none). It is a technical
  manual: white paper, black ink, hairline rules, one signal blue for what a
  step is about and one alarm red for what went wrong.
- Icons are Lucide, in one colour.
- Figures are isometric, drawn by `react-isokit` and coloured by the same
  tokens. A reader can press a part to read what it is.

## Build

- `apps/web` prerenders the course map and the first step of every lesson.
  The list of pages comes from `packages/curriculum/src/course.ts`.
- The build also writes the search index, the sitemap, `llms.txt` and one
  preview image per lesson (the first frame, through `toSvg`).
- A build needs no database and no server.
- GitHub Pages publishes the build. `.github/workflows/pages.yml` runs CI
  (`ci.yml`, which also runs on every pull request), builds with `BASE_PATH`
  set to the repository path, and deploys `apps/web/dist/client` on every
  push to `main`.

## Configuration

- Each app has a typed environment schema. A new variable goes into the
  schema first.
- `BASE_PATH` is the path the course is served under: `/` by default.
- The web app needs the server's address only for sign-in and sync. With no
  address, it hides sign-in and the course still works.
- The server needs the database address and the identity provider's keys.

## Code standards

Biome with the Ultracite presets, strict TypeScript, no `any`, no `!`,
exhaustive `switch`. Run `bun run fix`. The scaffold writes the full list of
standards into this document.
