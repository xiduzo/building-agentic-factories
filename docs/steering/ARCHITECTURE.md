# Architecture

How the application is built: the system, the packages, the lesson format, the
scene engine, the simulator and the small server. Read this before you add or
change a package, a lesson format field, a scene part or a server slice. Entry
point: [AGENTS.md](../../AGENTS.md), which holds the guardrail table (G1-G18).

**Status on 2026-12-04:** the three pure packages and the web app exist; the
server is still the scaffold. "What exists today" in
[AGENTS.md](../../AGENTS.md) lists what is real. Where this document
describes something that is not built, it is a design decision, not a fact
about the code.

## The eight decisions

1. **The course runs in the browser.** Learn and Practice make no API call.
   Every lesson page is prerendered. The course works with the server off.
2. **A lesson is data.** One typed TypeScript file per lesson, in the
   repository, checked by a schema and by content rules in CI.
3. **Authors write scenes; the engine derives the animation.** Each step
   holds the full state of the figure. Nobody writes a tween.
4. **One stage for lessons and for practice.** A lesson is a scripted list of
   scenes. A simulator run is a computed list of scenes. Both play on the same
   stage.
5. **The simulator is a pure function.** The same factory configuration and
   seed give the same run, in the browser, with no model call and no API key.
6. **Facts that age live in one registry.** A number, a price or a product
   name has a source and a review date, and lessons refer to it by id.
7. **The server is small.** It holds accounts and synced progress, nothing
   else. It is built as vertical slices on a hexagonal core.
8. **Progress only grows.** The browser is the first store. Merging two
   stores is a union, so sync can never lose a completed step.

## System

- Two apps: `apps/web` (TanStack Start) and `apps/server` (Hono + oRPC +
  Better Auth).
- Three pure packages hold the product: `packages/scene`,
  `packages/curriculum` and `packages/simulator`. They import no framework,
  no DOM and no network.
- The web app renders lessons at build time and plays them in the browser.
  It calls the server only for sign-in and progress sync.
- The server is the only writer to the database. It never serves lesson
  content.
- A visitor who never signs in gets the whole course. An account adds one
  thing: the same progress on every device.

```
                 packages/scene          pure: model, diff, frames, SVG
                   ▲          ▲
   packages/curriculum      packages/simulator      pure, no framework
   (lessons, facts)         (factory runs)          simulator does not draw
                   ▲          ▲
                    apps/web  ─────►  packages/contracts  ◄─────  apps/server
                    learn, practice   (oRPC, zod)                 identity, progress
                    (no API call)                                       │
                                                                  packages/db
```

## Repository layout

| Path                        | What                                                                                |
| --------------------------- | ----------------------------------------------------------------------------------- |
| `apps/web`                  | TanStack Start. Prerenders the course, plays lessons, runs the simulator            |
| `apps/server`               | Hono + oRPC + Better Auth, vertical slices on a hexagonal core                      |
| `packages/scene`            | the scene model, the builders, the transition engine and the SVG renderer           |
| `packages/curriculum`       | the lesson schema, `defineLesson`, the lessons, the fact registry, the course index |
| `packages/simulator`        | the factory simulation: configuration and seed in, a run out                        |
| `packages/contracts`        | oRPC contracts (zod) and the generated `openapi.json`: the API source of truth      |
| `packages/db`               | Drizzle schema and SQL migrations                                                   |
| `packages/ui`               | shadcn/ui component library and the design tokens                                   |
| `packages/config`           | tsconfig, Biome and dependency-cruiser presets                                      |
| `tooling/guardrails`        | the guardrail scripts for code and for content                                      |
| `turbo/generators`          | `bun run gen <lesson\|slice\|use-case\|port>`                                       |
| `openspec`                  | `specs/` (the application as built), `changes/`                                     |
| `docs/steering`             | these steering documents                                                            |
| `reports`, `research_notes` | the research behind the curriculum. Lessons cite sources, not these files           |

## Where each capability lives

| Capability     | What it covers                                                                      | Code                                                      |
| -------------- | ----------------------------------------------------------------------------------- | --------------------------------------------------------- |
| `curriculum`   | levels, modules, lessons, steps, facts and sources                                  | `packages/curriculum`                                     |
| `stage`        | drawing a scene and moving from one scene to the next                               | `packages/scene`, `apps/web/src/features/stage`           |
| `player`       | walking through one lesson: steps, keys, links to a step, predictions and exercises | `apps/web/src/features/learn`                             |
| `practice`     | the factory simulator and its dials                                                 | `packages/simulator`, `apps/web/src/features/practice`    |
| `progress`     | what a learner has completed, in the browser and synced                             | `apps/web/src/features/progress`, server slice `progress` |
| `search`       | the command palette over lessons, steps and terms                                   | `apps/web/src/features/search`                            |
| `identity`     | sign-in and the account                                                             | server slice `identity`, `apps/web/src/features/identity` |
| `localization` | interface text and translated lessons                                               | `apps/web/messages`, `packages/curriculum/locales`        |

One capability has one name everywhere: the spec folder, the package or
slice, and the web feature folder.

## The scene engine (`packages/scene`)

The engine is the deepest module in the product. Its interface is four pure
functions; everything hard sits behind them.

```ts
scene(...parts): Scene                               // build the full state of a figure
plan(from: Scene, to: Scene): Transition             // what enters, leaves, moves, changes
frame(transition: Transition, t: number): Frame      // the picture at time t, 0..1
toSvg(frame: Frame, view: View): string              // markup, the same on server and client
```

- A `Scene` is the **full state** of the figure: nodes, links, packets on
  links, labels and highlights. A step never says "move this there".
- `plan` matches parts by id. A part in both scenes moves or changes. A part
  only in `to` enters. A part only in `from` leaves. This is why ids must be
  stable inside a lesson (G12).
- `frame` and `toSvg` are pure, so the first frame of every step is rendered
  at build time, a test can compare frames without a browser, and the same
  code makes the social preview image.
- A node carries its glyph as path data, set by the kit. The colours come
  from the theme; the web app sets them as CSS variables in `index.css`,
  for light and dark.
- The package has two layers. `core` knows nodes, links and packets. `kit`
  holds the drawing vocabulary of this course: model, decision model, context window, app,
  harness, agent, tool, script, system, machine, human, queue, station,
  check, judge, guardrail, sandbox, repository, instructions, setting. A new lesson uses the kit. A new
  kind of part is a change to the kit, with a spec. A new block is a smaller
  change: a name in `Block` and a drawing in the stage.
- **Model, harness, agent.** A model is text in, text out. A harness is the
  program that runs a model in a loop: it runs the tools the model asks
  for, keeps the context and applies the guardrails. An agent is a model
  and a harness that runs it on a task. The course draws them in this
  order: a chat app and a model (module 01), a harness and a model (from
  module 02), the agent block once a step says what it is; the harness
  gains guardrails in module 04. A scene draws an agent either closed, as
  one agent block, or opened, as a harness, a context and a model. After
  the step that shows the agent block (`the-loop/one-block-for-an-agent`),
  closed is the default: a step opens the agent only when its subject is
  inside it, such as the call to the model, the context, or the harness
  acting against a request of the model. An
  agent links to a model only to say which model it runs on, with a link
  named "runs on" (G12).
- **Advice, guardrails, checks and judges.** Each stops a different thing.
  `instructions` is advice, such as an instruction file or a skill: the
  model reads it and can ignore it, so it stands in the context and never
  in the path of the work. A `guardrail` is a rule the harness applies
  before an action: a permission, a sandbox door, a limit, a lock. A
  `check` is code that passes or fails the work after it is made, the same
  way every time: lint, types, tests. A `judge` is a model that passes or
  fails work that code cannot test; it can be wrong. A part named a judge
  is a judge or an agent, and one named a guardrail or a limit is a
  guardrail (G12). A `setting` is a value the sender gives with a call,
  such as the model or the effort: the model does not read it as text, so
  it is not `instructions`. Its `level` is where the value stands.
- **Kinds that look alike stay apart.** An `app` is a program a person uses
  that calls a model, with no loop; a `harness` has the loop. A `script` is
  plain code that runs the same way every time, with no model that chooses
  what it does: a rule, a router, a schedule, a step of a workflow. A
  `station` is such code as a fixed step of a line, and it calls no model.
  A `system` is outside the factory: a ticket system, a bank.
  **Programs have two blocks.** The machine is all plain code, so a
  `script` and a `station` share it; a step that needs a model has a link
  to a model. The console is a program a person uses (`app`) or a system
  outside the factory (`system`). A program that no person uses is never
  an `app`, and stored data is a `repository`, never a `station`. The
  terminal block is only the object of a tool that runs commands, and the
  sign of code on a check. A `machine` is a computer; a `sandbox`
  is a closed place. A `tool` is an action: the stage draws the object it
  acts on, picked out of a small toolbox beside it, and the block it names
  is that object. The harness block is one cabinet of layers,
  one for each thing it keeps: the history (saved lines) and, on it, the
  context (a bar that fills while the flow plays, as the tray does). The
  tools are not a layer: a hammer, a spanner and a screwdriver hang from a rail on the side wall of the cabinet.
  A turning loop is on its lid. The agent block is that
  same cabinet with one more layer on it: the body and the black lid of the
  model, with the loop around its star, and the two settings of the model
  on the side of that layer, drawn as on a setting part: a slider and a
  knob. The model block has the same slider and knob on its side.
  A part names the `core` block for a
  model alone: the course draws the model so until the step of
  `dials-and-shapes` in which both settings are set. Before that step a
  setting stands beside the model as a part; from that step on the
  settings are on the model and no `setting` part stands in a scene.
- A `View` holds the theme, the projection (isometric or flat) and the
  extent: the grid area of all scenes of a lesson, so every frame fits one
  box. The projection and the theme are arguments. No colour,
  font or size is written in a lesson.
- The package imports nothing: no React, no DOM types, no npm package (G1).

`apps/web/src/features/stage` is the only code that touches the DOM for the
figure. It is one React component that owns an `<svg>`, runs the clock with
`requestAnimationFrame` and writes each frame to the DOM directly. React
mounts it and passes `from`, `to` and `playing`; React does not render per
frame. When the learner asks for reduced motion, it shows the last frame at
once.

- **A part is drawn as a block.** A block is one isometric object: a figure
  for a person, a black block for the model, a cabinet of layers for a
  harness, a tray that fills for the context window, a verdict station for a check and for a judge (a plate, a seat with the
  one who decides on it, and the verdict card in front: a script on a
  check, a model on a judge, and the block the part names for anyone else,
  as in `judge("approver", { block: "person" })`), a breaker for
  a guardrail (its lever trips when it stops an action), a drum for stored state. A kind has a block of its own, so a reader tells the
  kinds apart by shape, but for the two pairs that mean the same to a
  reader: `script` and `station` (the machine), `app` and `system` (the
  console). A part names another block when its kind
  covers things that look different: `repository("log", { block: "ledger" })`.
  For a tool the named block is the object picked out of its toolbox:
  `tool("cal", { block: "calendar" })`.
  The names are the `Block` type in `packages/scene`; the flat drawing
  ignores them.
- **Blocks are built from shared pieces**, in three layers. A change goes in
  the lowest layer that can hold it.

  | File                | Holds                                                                                |
  | ------------------- | ------------------------------------------------------------------------------------ |
  | `stage/solids.tsx`  | the solids: a box, a drum or cone, a ball. They know nothing of the course           |
  | `stage/details.tsx` | the details: marks on a face of a box, such as rules, a grid, lamps, a tick          |
  | `stage/blocks.tsx`  | the blocks: each one a short list of solids with details, painted back to front      |
  | `stage/parts.tsx`   | puts the block of a part at the part's place on the grid                             |
  | `stage/runs.ts`     | the run of a link: where its line starts and ends, its arrowhead, its side of a pair |

- **Every block stands on a pad** of one size and stays inside it; a test
  checks this for every block. A link runs on the floor from the edge of
  one pad to the edge of the next and ends in an arrowhead. Two links
  between the same two parts each keep to their own side: the lower one
  has its name under the line, the upper one above it. The flat SVG
  drawing does the same. A model that reads the context and writes into
  it has both links: `reads` from the context, `writes` back to it.
- **No link runs straight up the page.** The figure turns the grid, so two
  parts the same number of columns and rows apart (`[1, 1]` and `[2, 2]`)
  stand one above the other. A link between them would run through the
  name of the lower part and under its messages. A content rule refuses
  it, in a step, a lever change and a question. Put the part beside its
  neighbour (`[1, 2]` or `[2, 1]`) or across from it (`[2, 0]`, `[0, 2]`).
- A block takes its state from its part: `level` fills a tray or a queue, a
  red tone fails a check or closes a guardrail. It names no colour: the state classes (`live`,
  `alarm`) and the tokens in `index.css` colour every block alike.
- `/kit` shows every block at rest, live and in alarm, and the fullest
  figure of every lesson. Look at it after a change to a block.
- **The order of a scene's links is the order of its flow.** The flow plays on
  a loop: a pulse runs along each link in turn, the figure rests, then the
  flow starts again. A new step starts the loop from the first link. A packet waits for its link's turn, then travels
  from the link's start to its place. A lesson that wants a different flow
  lists its links in a different order. A scene in which a link carries
  work more than one time, as in a loop, writes its flow out with
  `flow(hop(...), ...)`: one hop for each message, in order, each on a link
  and with the name of its work. A lever state can put a different flow in. A packet always travels in the
  direction of its link.

## Lessons as data (`packages/curriculum`)

```
packages/curriculum/
├─ src/schema.ts                     zod: Lesson, Step, Chapter, Metric, Lever, Exercise
├─ src/define-lesson.ts              the only authoring API a lesson may import
├─ src/facts.ts                      the fact registry
├─ src/facts/<nn-module>.ts          the facts of one module; facts.ts joins them
├─ src/course.ts                     levels, modules, the order of lessons
├─ lessons/<nn-module>/<nn-lesson>.lesson.ts
└─ locales/<locale>/<lesson-id>.json translated text, by stable key
```

The shape of a lesson:

```ts
export default defineLesson({
  id: "the-loop", // stable: links and progress use it
  module: "02-from-chat-to-agent",
  title: "The loop",
  minutes: 9,
  difficulty: "beginner", // "level" means the rung 0-6, set by the module
  volatility: "evergreen", // or "fast"
  reviewedAt: "2026-12-04",
  steps: [
    {
      id: "one-call", // stable: progress uses it
      chapter: "setup", // setup | problem | technique | solution | trade-off | insight | recap
      label: "One call, one answer",
      body: ["The model answers once and stops."],
      callout: "Nothing here can read a file.",
      scene: scene(
        human("you", { at: [0, 0] }),
        model("model", { at: [1, 0] }),
        link("ask", "you", "model")
      ),
    },
    // …
  ],
});
```

The real example is
`packages/curriculum/lessons/01-the-model-call/01-one-call-no-memory.lesson.ts`.

- A lesson file imports only `define-lesson`, `facts`, and `scene` and the
  kit from `packages/scene`. It
  has no logic: no `Date`, no `Math.random`, no loops that hide content from
  a reviewer (G3).
- Every step carries the full scene. The player shows the difference; the
  author does not write it.
- A lesson has no metrics. A strip of numbers next to the figure was
  removed on 2026-12-05: the text rarely used it, a third of it repeated
  the text in words, and its numbers were made up with no source. A figure
  that matters is a prediction, a lever or a fact.
- A step may hold a `predict` prompt (asked on its step; the learner thinks,
  then reveals the answer) and a
  `exercise` (an ordering or free-recall question). Both are data in the same
  schema, so the player needs no second format.
- A step may hold a `lever`: the control that the learner works. The
  `kind` says which: a `cut` (a row of `bars` cut in two by one number,
  with the tokens `{{value}}`, `{{rest}}`, `{{sum}}` and `{{share}}`), a
  `dial` (one number to drag, with one reading for each value), a `choice`
  (options, each with its reading) or `switches` (the first rule that
  agrees with the switches gives the reading). A lever can hold a `task`
  (what to find out) and a `goal` (the reading to find, and what to say
  then). The player reads the lever (`features/learn/lever.ts`); the lesson
  holds no formula. An option of a choice can put parts of the figure in
  the spot.
- A lever changes the figure, so the learner sees what the control leads
  to. A state of a lever holds a scene change: `put` (parts built with the
  kit, each in the place of the part with the same id) and `take` (ids to
  take out; a node takes its links, a link its packets). A choice option, a
  switch (while on) and a rule (while it gives the reading) can each hold
  one in `scene`. A switch can hold one more in `without`, for while it is
  off. The player makes the changes of all switches in their order, then
  the change of the rule, so two switches that are off both show. A part
  that one switch removes goes in its `without`, not in a rule. A dial or a cut holds `scenes`, each from a value on, and
  can `follow` a node: its level follows the number, its note may hold the
  tokens of the lever. The step's own scene is the figure with no change;
  the player makes the changes of the lever's open position when the step
  opens (`leverScene` in `features/learn/lever.ts`, `alter` in
  `packages/scene/src/build.ts`), and the engine derives the transition
  between two positions as between two steps. The curriculum test checks
  that every change leaves a sound scene.
- A prediction can hold `options` and the place of the `right` one. Then
  the learner picks an option to see the answer.
- A wrong option of a question is a real mistake: what a learner at that
  point can believe. Each option but the right one has a reason (`at`, the
  place of the option, and `why`): under `wrong`, what the mistake is, or
  under `partly`, what is right in the option and what it misses. After the
  pick the player shows the reason under each option, and the `answer` says
  why the right option is right. An option that is right in part counts as
  not right.
- The player shows the options of a question in an order of its own, made
  from the words of the question (`features/learn/order.ts`), the same each
  time and for every learner. So no option points at another option. The
  content rules refuse a right option that its length gives away, and a
  lesson in which the longest option is the right one in more than half of
  its questions.
- A step may hold an `explain`: a `question` that the learner answers in
  words of their own, a `sample` answer and two to four `criteria`. The
  player shows the sample only after the learner wrote something. The
  learner ticks the criteria; nothing grades the text, and it stays in the
  browser (`features/learn/work.ts`, apart from progress).
- A step may hold a `diagnose`: a `task`, the id of the part that is the
  `fault`, what to say when the learner finds it (`found`), `clues` for
  wrong parts that need words of their own, and `otherwise` for the rest.
  Every part of the scene is a suspect. The player holds back the text of
  the step until the learner finds the fault or goes on. The scene must not
  highlight the fault.
- A lesson holds two `recall` questions about itself, each with `options`,
  the `right` one and an `answer`. A recall question stands alone: it does
  not point at a figure or at the text of the lesson. `recallFor` in
  `course.ts` says which questions a lesson opens with: from one, five and
  thirteen lessons back. The questions stand before the first step, on the
  main path, and the learner can go past them.
- A module holds its `outcomes` in `course.ts`: what a learner can do after
  it. The course map shows them.
- A paragraph of `body` is a text, or a note: `{ at, text }`, where `at` is
  the id of a part of the scene. The player gives the note and the part the
  same number. The notes, and the short `note` on a part in the figure,
  tell what a step changed; there is no separate list of changes.
- While a prediction is open, the player shows only the question, and the
  figure stays one step back. The answer plays the change.
- Product names, prices and commands do not go in `body`. They go in the
  lesson's `tools` layer (one tab per tool) and in facts. The figure and
  the narration stay vendor-neutral, so they age slowly.
- English is the source language and lives in the lesson file. A
  translation is a JSON file per lesson per locale, keyed by
  `<step-id>.<field>`. A missing key falls back to English (G16).
- `course.ts` lists every lesson of every module as an id and a title,
  published or not. A lesson is published when a `.lesson.ts` file with
  that id is registered there. The file's title must equal the listed one.
- `course.ts` is the one place that orders levels, modules and lessons. The
  course index, the search index, the sitemap and `llms.txt` are generated
  from it at build time.

### Facts and sources

This subject changes every month. A lesson that states a number from memory
is wrong within a quarter.

```ts
fact("metr.time-horizon", {
  value: "about 40 hours",
  asOf: "2026-11",
  source: { url: "https://…", read: "2026-12-01", standing: "primary" }, // primary | secondary
  volatility: "fast",
});
```

- A lesson refers to a fact with `fact("metr.time-horizon")`. The text of
  the value is filled in at build time, with a link to the source and the
  date.
- A claim with a number, a date, a price or a product name must be a fact
  (G10). A fact with no first-hand or second-hand source cannot be published.
- A `fast` fact or lesson that was not reviewed in the last 90 days fails
  the freshness check (G11). The fix is to read the source again and update
  the date, or to change the value.

## The simulator (`packages/simulator`)

Practice is a factory the learner can break. It is a discrete-event
simulation, not a model call.

```ts
simulate(config: FactoryConfig, seed: number): Run
// Run = { ticks: FactoryState[], metrics: Series[], events: Event[] }
```

- `FactoryConfig` is the set of dials: work arriving, number of agents,
  model tier, cache hit rate, test strictness, review policy and capacity,
  CI capacity, merge queue.
- A `Run` reports what the course teaches: throughput, cost per merged
  change, review queue length, time to merge, escaped defects.
- The same configuration and seed give the same run (G13). The random
  numbers come from a seeded generator inside the package. A run fits in a
  link, so a learner can share the factory they broke.
- The simulator knows nothing about drawing. `apps/web/src/features/practice`
  maps a `FactoryState` to a `Scene` with the kit, and the stage plays it.
- The rates inside the model (how often an agent fails a test, what a review
  costs) are facts with sources where a source exists, and are marked as
  assumptions where none does. The interface shows which is which.
- A lesson that quotes a figure the simulator covers takes it from a
  recorded simulator run, so the lesson and the practice never disagree.

## Web shape

```
apps/web/src/
├─ routes/                          one file per route
│  ├─ index.tsx                     the course map
│  ├─ learn/$lesson/$step.tsx       a step of a lesson; step 1 is prerendered
│  └─ practice/…                    the simulator
├─ features/
│  ├─ stage/                        the SVG component (the only figure DOM code)
│  ├─ learn/                        the player: reducer, keys, predictions, levers, exercises
│  ├─ practice/                     dials, state-to-scene mapping, run sharing
│  ├─ progress/                     the browser store and the sync client
│  ├─ search/                       the palette and its index
│  └─ identity/                     sign-in
├─ components/                      the shell: header, course navigation
└─ lib/                             error messages, the oRPC client
```

- **A lesson has a real address.** `/learn/<lesson>/<step>` works without
  JavaScript for reading: the narration and the first frame are in the HTML.
  The reference site uses one page and a hash, which no search engine and no
  agent can read.
- **The player is a reducer.** `(state, event) → state`, with no effects,
  tested as a function. The route applies it and the stage plays the result.
- **Learn and Practice import no API client** (G5). Only `features/progress`
  and `features/identity` call the server, and both fail quietly: a learner
  who is offline keeps learning.
- **The layout responds.** Wide screens show navigation, stage and narration
  side by side. Narrow screens stack the stage above the narration. The
  scene scales through its `viewBox`; no fixed canvas is scaled as a whole.
- The web app holds no server rule. It may hide what a person cannot do; the
  server refuses it.

## Progress

- The browser store is one versioned record in `localStorage`: per lesson,
  the set of completed step ids, plus the last position. Step ids, not step
  numbers, so a lesson that gains a step does not corrupt anybody's record.
- A lesson is complete when every step id it has **today** is in the set. A
  lesson that changes becomes incomplete again by itself.
- Merge is a union of the sets and the later of the two last positions. It
  has no conflict and is safe to repeat. The server merges: on sign-in and
  after each completed step the browser sends its record and stores the
  merged record it gets back.
- Reset is the one operation that shrinks progress. It is an explicit action
  with its own use case and time stamp.

## Server shape

```
apps/server/src/
├─ features/<capability>/          identity, progress
│  ├─ domain/                      pure TS rules. No I/O, no npm packages
│  ├─ application/
│  │  ├─ ports.ts                  driven ports (interfaces)
│  │  └─ <verb-noun>.ts (+ .test)  one use case per file, one per request
│  ├─ adapters/in/rpc.ts           oRPC: parse, call one use case, map the Result
│  ├─ adapters/out/                real + in-memory adapters, <port>.contract.ts suite
│  └─ index.ts                     the slice's public API
├─ shared/kernel/                  Result, Brand, Clock
├─ platform/                       config, auth, http, persistence
└─ main.ts                         composition root: the only place adapters are created
```

- Inside a slice, dependencies point inward: adapters, then use cases, then
  domain. Every request is exactly one use case.
- Use cases take their dependencies as an argument and return a `Result`.
  They never throw for an outcome the spec describes. Who may do what is
  decided in the use case.
- Every port has a real adapter, an in-memory adapter and one contract suite
  that both pass.
- Every API error comes from one catalogue in `packages/contracts`.
- The server calls no outside service and sends no mail. Sign-in is through
  an identity provider (see the open decisions).
- The merge rule of progress is written once, in
  `features/progress/domain`. The browser does not merge: it sends its
  record and stores the merged record the server returns.

## Tests in short

A steering document for tests comes with the scaffold. The principle is
fixed now: test each behaviour once, at the lowest layer that can catch it,
and write no browser test.

| Layer                          | Owns                                                                                                                      |
| ------------------------------ | ------------------------------------------------------------------------------------------------------------------------- |
| Static                         | types, lint, import boundaries, contract drift, every content rule                                                        |
| Scene                          | `plan` and `frame` as functions; a snapshot of the first frame of every step                                              |
| Curriculum                     | the schema and the content rules, run over every lesson                                                                   |
| Simulator                      | invariants as property tests (no work is lost, queues never go negative), the same seed gives the same run, recorded runs |
| Player                         | the reducer as a function                                                                                                 |
| Use case                       | each server scenario, with in-memory adapters                                                                             |
| Port contract, API integration | adapters and wiring, against Postgres in Testcontainers                                                                   |
| Web render                     | what a screen shows, in happy-dom                                                                                         |

The engine is pure so that the animation needs no browser to be tested.

## What we take from the reference site, and what we do not

[designed-to-scale.vercel.app](https://designed-to-scale.vercel.app) has no
licence. We take the pattern and write everything ourselves; we copy no text,
no code, no drawing and not its look.

| Pattern                                                 | Here                                              |
| ------------------------------------------------------- | ------------------------------------------------- |
| lesson = data, step = full scene, engine derives motion | the same idea, our own engine                     |
| typed chapters, one callout                             | the same idea, in our schema                      |
| fixes that cause the next problem                       | the rule for every module's storyline             |
| one page with `#/lesson/step`                           | real, prerendered addresses                       |
| a fixed canvas scaled to fit                            | a responsive layout                               |
| the English sentence as translation key                 | stable keys per step                              |
| Practice, Design Lab and Cheatsheets as empty tabs      | Practice is built; nothing ships as a placeholder |
| no sources, no dates                                    | the fact registry and the freshness check         |

## Open decisions

Each needs an answer from the owner before the change that depends on it.

| Decision                                | Proposal                                                                                                              | Blocks               |
| --------------------------------------- | --------------------------------------------------------------------------------------------------------------------- | -------------------- |
| Is there a server in the first release? | Scaffold it now, because Better-T-Stack cannot add a backend later. Ship the first three modules without deploying it | the scaffold command |
| How do people sign in?                  | GitHub only. The learners are developers, and the server then stores no password and sends no mail                    | `identity`           |
| Which languages at launch?              | English only, with the translation files in place. Dutch second                                                       | `localization`       |
| Flat or isometric drawings?             | Decide with a prototype of one lesson in both projections. The engine takes the projection as an argument either way  | the kit              |
| Where does it run?                      | Containers for web and server, Postgres beside them                                                                   | deployment           |
| Do we measure where learners stop?      | Not in the first release. Later, counts per step without cookies or accounts                                          | none yet             |
| The name and the package scope          | `@factories/*` as a working name                                                                                      | the scaffold command |
