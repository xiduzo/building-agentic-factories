import type { Asked, Level, Module } from "./course.ts";
import { findLesson, LEVELS, MODULES, recallFor } from "./course.ts";
import type { FactRegistry } from "./facts.ts";
import { FACTS } from "./facts.ts";
import type {
  Choice,
  Cut,
  Diagnosis,
  Dial,
  Explanation,
  Lesson,
  Lever,
  LeverReading,
  Paragraph,
  Prediction,
  Recall,
  Step,
  Switches,
} from "./schema.ts";

/**
 * The whole course as one Markdown text, in course order: for a reader or a
 * model that must see all of it at once. Pure: the script that writes the
 * file is `scripts/course-md.ts`.
 */

const FACT = /\{\{fact:(?<id>[a-z0-9.-]+)\}\}/gu;
const NOT_A_SLUG = /[^a-z0-9 -]/gu;
const SPACE = / /gu;
const TWO = 2;

const registry: FactRegistry = FACTS;

/** The words of an anchor, as a Markdown viewer makes them from a heading. */
const slug = (heading: string): string =>
  heading.toLowerCase().replaceAll(NOT_A_SLUG, "").replaceAll(SPACE, "-");

const twoDigits = (value: number): string => String(value).padStart(TWO, "0");

/** A text of a lesson, with each fact as its value and a note to its source. */
const said = (text: string, used: Set<string>): string =>
  text.replaceAll(FACT, (_match, id: string) => {
    used.add(id);
    return `${registry[id]?.value ?? id}[^${id}]`;
  });

const quoted = (lines: readonly string[]): string =>
  lines.map((line) => (line === "" ? ">" : `> ${line}`)).join("\n");

const options = (
  choices: readonly string[],
  right: number,
  used: Set<string>
): string[] =>
  choices.map(
    (choice, index) =>
      `${index + 1}. ${said(choice, used)}${index === right ? " ✓" : ""}`
  );

const prediction = (predict: Prediction, used: Set<string>): string =>
  quoted([
    `**Predict:** ${said(predict.question, used)}`,
    "",
    ...(predict.options === undefined
      ? []
      : [...options(predict.options, predict.right ?? -1, used), ""]),
    `**Answer:** ${said(predict.answer, used)}`,
  ]);

const shown = (reading: LeverReading, unit?: string): string =>
  typeof reading === "number" && unit !== undefined
    ? `${reading} ${unit}`
    : String(reading);

const cutLines = (lever: Cut): string[] => [
  `${lever.label} (${lever.unit} per bar): ${lever.bars.join(", ")}`,
  "",
  lever.prompt.replace("{{value}}", `_n_ (starts at ${lever.start})`),
  lever.outcome.replaceAll(/\{\{(?<token>[a-z]+)\}\}/gu, "_$<token>_"),
];

const dialLines = (lever: Dial): string[] => [
  `${lever.prompt.replace("{{value}}", "_n_")} — ${lever.outcome}:`,
  "",
  ...lever.readings.map((reading, index) => {
    const value = lever.min + index;
    const start = value === lever.start ? " (start)" : "";
    return `- ${value}${start} → ${shown(reading, lever.unit)}`;
  }),
];

const choiceLines = (lever: Choice): string[] => [
  `${lever.prompt} — ${lever.outcome}:`,
  "",
  ...lever.options.map((option, index) => {
    const start = index === lever.start ? " (start)" : "";
    return `- ${option.label}${start} → ${shown(option.reading)}`;
  }),
];

const switchesLines = (lever: Switches): string[] => {
  const name = (at: number): string => lever.switches[at]?.label ?? "?";
  const when = (rule: Switches["rules"][number]): string =>
    [
      ...(rule.on ?? []).map((at) => `${name(at)} on`),
      ...(rule.off ?? []).map((at) => `${name(at)} off`),
    ].join(", ");
  return [
    `${lever.prompt}: ${lever.switches
      .map((item) => `${item.label} (${item.on ? "on" : "off"})`)
      .join(", ")}`,
    "",
    `${lever.outcome}:`,
    "",
    ...lever.rules.map((rule) => `- ${when(rule)} → ${shown(rule.reading)}`),
    `- otherwise → ${shown(lever.otherwise)}`,
  ];
};

const controlLines = (lever: Lever): string[] => {
  switch (lever.kind) {
    case "cut":
      return cutLines(lever);
    case "dial":
      return dialLines(lever);
    case "choice":
      return choiceLines(lever);
    case "switches":
      return switchesLines(lever);
    default: {
      const unknown: never = lever;
      return unknown;
    }
  }
};

/** The reading the learner must find. The lever does not open on it. */
const goalLines = (lever: Lever, used: Set<string>): string[] =>
  lever.kind === "cut" || lever.goal === undefined
    ? []
    : [
        "",
        `**The learner must find the setting that gives:** ${shown(lever.goal.reading)}. **Then the lever says:** ${said(lever.goal.found, used)}`,
      ];

const leverBlock = (lever: Lever, used: Set<string>): string =>
  quoted([
    `**Try it** (${lever.kind})`,
    ...(lever.task === undefined ? [] : [said(lever.task, used)]),
    "",
    ...controlLines(lever),
    ...goalLines(lever, used),
  ]);

const label = (step: Step, part: string): string =>
  step.scene.nodes.find((node) => node.id === part)?.label ?? part;

const diagnosisBlock = (
  step: Step,
  diagnose: Diagnosis,
  used: Set<string>
): string =>
  quoted([
    "**Find the fault** (the text of the step shows after it)",
    said(diagnose.task, used),
    "",
    `Parts to pick from: ${step.scene.nodes
      .filter((node) => node.label !== "")
      .map((node) => node.label)
      .join(", ")}`,
    "",
    `- ${label(step, diagnose.fault)} ✓ → ${said(diagnose.found, used)}`,
    ...Object.entries(diagnose.clues ?? {}).map(
      ([part, clue]) => `- ${label(step, part)} → ${said(clue, used)}`
    ),
    `- any other part → ${said(diagnose.otherwise, used)}`,
  ]);

const explanationBlock = (explain: Explanation, used: Set<string>): string =>
  quoted([
    "**In your own words** (the learner writes, then compares)",
    said(explain.question, used),
    "",
    `**Sample answer:** ${said(explain.sample, used)}`,
    "",
    "**Criteria the learner ticks:**",
    "",
    ...explain.criteria.map((criterion) => `- ${said(criterion, used)}`),
  ]);

const paragraph = (step: Step, item: Paragraph, used: Set<string>): string =>
  typeof item === "string"
    ? said(item, used)
    : `**${label(step, item.at)}:** ${said(item.text, used)}`;

const metricsLine = (lesson: Lesson, step: Step): string =>
  `<sub>${lesson.metrics
    .map((metric) => {
      const value = step.metrics[metric.id] ?? "—";
      const unit =
        metric.unit !== undefined && typeof value === "number"
          ? ` ${metric.unit}`
          : "";
      return `${metric.label}: ${value}${unit}`;
    })
    .join(" · ")}</sub>`;

const stepBlocks = (
  lesson: Lesson,
  step: Step,
  number: number,
  used: Set<string>
): string[] => [
  `#### ${number}. ${step.label}`,
  `_${step.chapter}_`,
  ...(step.predict === undefined ? [] : [prediction(step.predict, used)]),
  ...(step.diagnose === undefined
    ? []
    : [diagnosisBlock(step, step.diagnose, used)]),
  ...(step.changed.length === 0
    ? []
    : [
        `**What changed:** ${step.changed.map((line) => said(line, used)).join("; ")}`,
      ]),
  ...step.body.map((item) => paragraph(step, item, used)),
  `**Keep this:** ${said(step.callout, used)}`,
  ...(step.lever === undefined ? [] : [leverBlock(step.lever, used)]),
  ...(step.explain === undefined ? [] : [explanationBlock(step.explain, used)]),
  metricsLine(lesson, step),
];

const recallBlock = (
  title: string,
  question: Recall,
  used: Set<string>
): string =>
  quoted([
    `**${title}** ${said(question.question, used)}`,
    "",
    ...options(question.options, question.right, used),
    "",
    `**Answer:** ${said(question.answer, used)}`,
  ]);

const openingBlocks = (
  asked: readonly Asked[],
  number: (id: string) => number
) =>
  asked.length === 0
    ? []
    : [
        `_The lesson opens with recall questions from: ${asked
          .map(
            (item) =>
              `lesson ${number(item.lesson.id)} (question ${item.at + 1})`
          )
          .join(", ")}._`,
      ];

const lessonBlocks = (
  lesson: Lesson,
  number: (id: string) => number,
  used: Set<string>
): string[] => [
  `### ${number(lesson.id)}. ${lesson.title}`,
  `_${lesson.subtitle}_`,
  `${lesson.difficulty} · ${lesson.minutes} min · reviewed ${lesson.reviewedAt}`,
  ...openingBlocks(recallFor(lesson.id), number),
  ...lesson.steps.flatMap((step, index) =>
    stepBlocks(lesson, step, index + 1, used)
  ),
  "#### Recall questions about this lesson",
  "_Later lessons open with these. The learner answers from memory._",
  ...lesson.recall.map((question, index) =>
    recallBlock(`Question ${index + 1}:`, question, used)
  ),
];

const moduleHeading = (module: Module, at: number): string =>
  `Module ${twoDigits(at + 1)}: ${module.title}`;

const moduleBlocks = (
  module: Module,
  at: number,
  number: (id: string) => number,
  used: Set<string>
): string[] => [
  `## ${moduleHeading(module, at)}`,
  [
    "After this module the learner can:",
    "",
    ...module.outcomes.map((outcome) => `- ${outcome}`),
  ].join("\n"),
  ...module.lessons.flatMap((entry) => {
    const lesson = findLesson(entry.id);
    return lesson === undefined
      ? [`### ${number(entry.id)}. ${entry.title}`, "_Planned._"]
      : lessonBlocks(lesson, number, used);
  }),
];

const contents = (number: (id: string) => number): string =>
  LEVELS.flatMap((level) => {
    const onLevel = MODULES.filter((module) => module.level === level.number);
    return onLevel.length === 0
      ? []
      : [
          `- **Level ${level.number}: ${level.rung}**`,
          ...onLevel.flatMap((module) => {
            const heading = moduleHeading(module, MODULES.indexOf(module));
            return [
              `  - [${module.title}](#${slug(heading)})`,
              ...module.lessons.map((entry) => {
                const title = `${number(entry.id)}. ${entry.title}`;
                return `    - [${title}](#${slug(title)})`;
              }),
            ];
          }),
        ];
  }).join("\n");

const levelBlocks = (
  level: Level,
  number: (id: string) => number,
  used: Set<string>
): string[] => {
  const onLevel = MODULES.filter((module) => module.level === level.number);
  return onLevel.length === 0
    ? []
    : [
        `# Level ${level.number}: ${level.rung}`,
        level.summary,
        ...onLevel.flatMap((module) =>
          moduleBlocks(module, MODULES.indexOf(module), number, used)
        ),
      ];
};

/** One line for each fact that the course uses, in the order of first use. */
const sources = (used: ReadonlySet<string>): string =>
  [...used]
    .flatMap((id) => {
      const entry = registry[id];
      return entry === undefined
        ? []
        : [
            `[^${id}]: ${entry.source.url} "${entry.source.standing}, true as of ${entry.asOf}"`,
          ];
    })
    .join("\n");

export const courseMarkdown = (): string => {
  const order = MODULES.flatMap((module) =>
    module.lessons.map((entry) => entry.id)
  );
  const number = (id: string): number => order.indexOf(id) + 1;
  const used = new Set<string>();
  const levels = LEVELS.flatMap((level) => levelBlocks(level, number, used));
  const blocks = [
    "# Building Agentic Factories",
    "The whole course in one file, in course order. Generated from `packages/curriculum` with `bun run course:md`; do not edit by hand.",
    "## Contents",
    contents(number),
    "---",
    ...levels,
    "---",
    "## Sources",
    sources(used),
  ];
  return `${blocks.join("\n\n")}\n`;
};
