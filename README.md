<picture>
  <source
    media="(prefers-color-scheme: dark)"
    srcset="docs/assets/banner-dark.png"
  >
  <img
    alt="Building Agentic Factories: how work gets built by agents, from one model call to a factory."
    src="docs/assets/banner-light.png"
  >
</picture>

# Building Agentic Factories

> [!WARNING]
> This course is a work in progress. Lessons, figures and facts can change
> without notice.

A free, visual course on how work gets built by agents, from one model call
to a whole factory. The work can be software, and just as well a report, a
campaign or a lesson plan.

**[Take the course →](https://xiduzo.github.io/building-agentic-factories/)**

You step through animated diagrams. At each step you predict what happens,
pull a lever, or diagnose a factory that went wrong. When you finish, you can
design a factory, find out why one fails, and defend your choices. You do not
write code, and the course makes no model call: it runs in your browser.

## The course

One course, in one order. Each module builds on the one before it.

| #   | Module              |
| --- | ------------------- |
| 01  | The model call      |
| 02  | From chat to agent  |
| 03  | Context engineering |
| 04  | The harness         |
| 05  | Proving the work    |
| 06  | Long-running agents |
| 07  | Many agents         |
| 08  | The factory line    |
| 09  | Trust at volume     |
| 10  | Whole factories     |

## How it is built

- **A lesson is data.** Each lesson is one `.lesson.ts` file with no logic in
  it. A step holds the full scene; the engine works out the animation.
- **The scene engine and the simulator are pure.** No React, no DOM, no
  clock. The same input always gives the same drawing and the same run.
- **The course is prerendered.** Every step of every lesson is a static page.
  GitHub Pages serves it; no server and no database are needed.
- **A claim that ages is a fact** with a source and a review date.

| Path                  | What                                                           |
| --------------------- | -------------------------------------------------------------- |
| `apps/web`            | the course: TanStack Start, shadcn/ui, isometric figures       |
| `packages/curriculum` | the lesson schema, the lessons, the facts and the course order |
| `packages/scene`      | the scene model, the transition engine and the SVG renderer    |
| `packages/simulator`  | the factory simulation                                         |
| `apps/server`         | accounts and synced progress (not deployed yet)                |

## Run it yourself

You need [Bun](https://bun.sh) and Node 26 (see `.nvmrc`).

```bash
bun install
bun run dev:web     # the course on http://localhost:3001, no server needed
bun run ci          # lint, import boundaries, type check, build and tests
bun run course:md   # the whole course as one Markdown file, COURSE.md
```

## Contributing

Read [AGENTS.md](AGENTS.md) first. It has the rules every change follows and
the guardrails that CI checks. [GLOSSARY.md](GLOSSARY.md) has the one word we
use for each thing. Found a wrong claim or a step that confuses you? Open an
issue.
