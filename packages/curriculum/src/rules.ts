import { alter, check } from "@factories/scene/build";
import type { Scene } from "@factories/scene/model";
import type { FactRegistry } from "./facts.ts";
import { factIdsIn, withoutFacts } from "./facts.ts";
import type {
  Choice,
  Cut,
  Dial,
  Lesson,
  LeverSceneChange,
  Question,
  Step,
  Switches,
} from "./schema.ts";
import { LEVER_TOKENS, lessonSchema, wordsOf } from "./schema.ts";

/**
 * The content rules. Each function returns the problems it finds as
 * sentences; an empty list means the lesson may be published.
 */

const MAX_PARAGRAPH_WORDS = 45;
const MAX_CALLOUT_WORDS = 30;
const DIGIT = /\d/u;
const SPACE = /\s+/u;

/**
 * A sentence that reports what someone found ("one team reports", "researchers
 * measured") is a claim that ages, so its text must hold a fact.
 */
const ATTRIBUTION =
  /\b(?:one|a|another|some|several|many)\s+(?:large\s+|small\s+)?(?:company|companies|team|teams|study|studies|survey|surveys|maker|makers|vendor|vendors|lab|labs|trial|paper|benchmark|builder|builders|audit firm|firm|engineers?|group|regulator)\b[^.]*?\b(?:reports?|reported|measured|found|finds|showed|shows|says|said|counted|claims?|saw|warns?|warned|wrote|tested|ran)\b|\bresearchers?\b[^.]*?\b(?:found|showed|measured|reported|broke|say|said|report|saw)\b/iu;

const words = (text: string): number =>
  text.trim().split(SPACE).filter(Boolean).length;

const withoutLeverTokens = (text: string): string =>
  LEVER_TOKENS.reduce(
    (rest, token) => rest.replaceAll(`{{${token}}}`, ""),
    text
  );

type LeverPart = NonNullable<Step["lever"]>;

const strings = (values: readonly unknown[]): string[] =>
  values.filter((value): value is string => typeof value === "string");

/** The words of a lever that are its own: all but the numbers it shows. */
const leverTexts = (lever: LeverPart): string[] => {
  const shared = [lever.outcome, lever.prompt, lever.task];
  switch (lever.kind) {
    case "cut":
      return strings([...shared, lever.label, lever.unit]);
    case "dial":
      return strings([
        ...shared,
        lever.goal?.found,
        lever.goal?.reading,
        ...lever.readings,
      ]);
    case "choice":
      return strings([
        ...shared,
        lever.goal?.found,
        lever.goal?.reading,
        ...lever.options.flatMap((option) => [option.label, option.reading]),
      ]);
    case "switches":
      return strings([
        ...shared,
        lever.goal?.found,
        lever.goal?.reading,
        lever.otherwise,
        ...lever.switches.map((item) => item.label),
        ...lever.rules.map((rule) => rule.reading),
      ]);
    default: {
      const unknown: never = lever;
      return unknown;
    }
  }
};

/** Every reading a lever can show. */
const readingsOf = (lever: LeverPart): (number | string)[] => {
  switch (lever.kind) {
    case "cut":
      return [];
    case "dial":
      return lever.readings;
    case "choice":
      return lever.options.map((option) => option.reading);
    case "switches":
      return [lever.otherwise, ...lever.rules.map((rule) => rule.reading)];
    default: {
      const unknown: never = lever;
      return unknown;
    }
  }
};

const tokenProblems = (step: Step, texts: readonly string[]): string[] =>
  texts
    .filter((text) => withoutLeverTokens(text).includes("{{"))
    .map(
      (text) =>
        `step "${step.id}" has a lever with a token it does not know ("${text}")`
    );

const NO_VALUE = "has a lever whose prompt has no {{value}} to drag";

const cutProblems = (step: Step, lever: Cut): string[] => [
  ...(lever.start > lever.bars.length
    ? [`step "${step.id}" starts its lever past the last of its bars`]
    : []),
  ...(lever.prompt.includes("{{value}}")
    ? []
    : [`step "${step.id}" ${NO_VALUE}`]),
  ...tokenProblems(step, [lever.prompt, lever.outcome]),
];

const dialProblems = (step: Step, lever: Dial): string[] => [
  ...(lever.start < lever.min ||
  lever.start >= lever.min + lever.readings.length
    ? [`step "${step.id}" starts its lever at a value with no reading`]
    : []),
  ...(lever.prompt.includes("{{value}}")
    ? []
    : [`step "${step.id}" ${NO_VALUE}`]),
];

const choiceProblems = (step: Step, lever: Choice): string[] => {
  const parts = new Set(step.scene.nodes.map((node) => node.id));
  return [
    ...(lever.start !== undefined && lever.start >= lever.options.length
      ? [`step "${step.id}" starts its lever at an option it does not have`]
      : []),
    ...lever.options
      .flatMap((option) => option.spot ?? [])
      .filter((part) => !parts.has(part))
      .map(
        (part) =>
          `step "${step.id}" has an option that points at "${part}", which is not in its scene`
      ),
  ];
};

const switchesProblems = (step: Step, lever: Switches): string[] =>
  lever.rules
    .flatMap((rule) => [...(rule.on ?? []), ...(rule.off ?? [])])
    .some((at) => at >= lever.switches.length)
    ? [`step "${step.id}" has a rule for a switch it does not have`]
    : [];

/** The problems of the control itself, apart from its goal. */
const controlProblems = (step: Step, lever: LeverPart): string[] => {
  switch (lever.kind) {
    case "cut":
      return cutProblems(step, lever);
    case "dial":
      return dialProblems(step, lever);
    case "choice":
      return choiceProblems(step, lever);
    case "switches":
      return switchesProblems(step, lever);
    default: {
      const unknown: never = lever;
      return unknown;
    }
  }
};

/** What a lever shows when its step opens. Nothing for an open choice. */
const openingOf = (lever: LeverPart): number | string | undefined => {
  switch (lever.kind) {
    case "cut":
      return;
    case "dial":
      return lever.readings[lever.start - lever.min];
    case "choice":
      return lever.start === undefined
        ? undefined
        : lever.options[lever.start]?.reading;
    case "switches": {
      const rule = lever.rules.find(
        (item) =>
          (item.on ?? []).every((at) => lever.switches[at]?.on === true) &&
          (item.off ?? []).every((at) => lever.switches[at]?.on !== true)
      );
      return rule === undefined ? lever.otherwise : rule.reading;
    }
    default: {
      const unknown: never = lever;
      return unknown;
    }
  }
};

/**
 * A goal is a thing to find: a reading the lever can show, and does not
 * show when the step opens.
 */
const goalProblems = (step: Step, lever: LeverPart): string[] => {
  if (lever.kind === "cut" || lever.goal === undefined) {
    return [];
  }
  const goal = lever.goal.reading;
  const problems: string[] = [];
  if (!readingsOf(lever).includes(goal)) {
    problems.push(
      `step "${step.id}" has a lever with a goal that no reading can reach`
    );
  }
  if (openingOf(lever) === goal) {
    problems.push(
      `step "${step.id}" has a lever that opens on its goal, so there is nothing to find`
    );
  }
  return problems;
};

/** Every change a lever can make to the figure. */
const sceneChangesOf = (lever: LeverPart): LeverSceneChange[] => {
  switch (lever.kind) {
    case "cut":
    case "dial":
      return lever.scenes ?? [];
    case "choice":
      return lever.options.flatMap((option) =>
        option.scene === undefined ? [] : [option.scene]
      );
    case "switches":
      return [
        ...lever.switches.flatMap((item) => [item.scene, item.without]),
        ...lever.rules.map((item) => item.scene),
      ].filter((item) => item !== undefined);
    default: {
      const unknown: never = lever;
      return unknown;
    }
  }
};

/**
 * A change of the figure takes out only parts of the scene, and leaves a
 * sound scene. A followed part is a node of the scene.
 */
const leverSceneProblems = (step: Step, lever: LeverPart): string[] => {
  const ids = new Set([
    ...step.scene.nodes.map((part) => part.id),
    ...step.scene.links.map((part) => part.id),
    ...step.scene.packets.map((part) => part.id),
  ]);
  const problems = sceneChangesOf(lever).flatMap((change) => [
    ...(change.take ?? [])
      .filter((part) => !ids.has(part))
      .map(
        (part) =>
          `step "${step.id}" has a lever that takes out "${part}", which is not in its scene`
      ),
    ...check(alter(step.scene, change)).map(
      (problem) => `step "${step.id}", a lever change: ${problem}`
    ),
  ]);
  if (
    (lever.kind === "cut" || lever.kind === "dial") &&
    lever.follow !== undefined
  ) {
    const { part } = lever.follow;
    if (!step.scene.nodes.some((node) => node.id === part)) {
      problems.push(
        `step "${step.id}" has a lever that follows "${part}", which is not a node of its scene`
      );
    }
  }
  return problems;
};

const leverProblems = (step: Step): string[] =>
  step.lever === undefined
    ? []
    : [
        ...controlProblems(step, step.lever),
        ...goalProblems(step, step.lever),
        ...leverSceneProblems(step, step.lever),
      ];

/**
 * While a question is asked, the figure is the step before with the
 * question's change made. The change takes out only parts of that figure
 * and leaves a sound scene. The first step has no step before it.
 */
const askedSceneProblems = (lesson: Lesson): string[] =>
  lesson.steps.flatMap((step, at) => {
    const change = step.predict?.scene;
    if (change === undefined) {
      return [];
    }
    const before = lesson.steps[at - 1];
    if (before === undefined) {
      return [
        `step "${step.id}" changes the figure of its question, but no step comes before it`,
      ];
    }
    const ids = new Set([
      ...before.scene.nodes.map((part) => part.id),
      ...before.scene.links.map((part) => part.id),
      ...before.scene.packets.map((part) => part.id),
    ]);
    return [
      ...(change.take ?? [])
        .filter((part) => !ids.has(part))
        .map(
          (part) =>
            `step "${step.id}" has a question that takes out "${part}", which is not in the figure before it`
        ),
      ...check(alter(before.scene, change)).map(
        (problem) => `step "${step.id}", the figure of its question: ${problem}`
      ),
    ];
  });

/** The right option is longer than each other option by at least this much. */
const LONGER = 5;

/**
 * How much longer than the longest other option the right option may be.
 * Options of about one length give no hint.
 */
const MAX_RIGHT_LENGTH = 1.4;
/** A short option may be this many characters longer, whatever the share. */
const LENGTH_SLACK = 12;
/** In at most this share of the questions of a lesson is the right option the longest. */
const MAX_LONGEST_SHARE = 0.5;
/** The player shows the options in an order of its own, so none can point at another. */
const POINTS_AT_OPTIONS =
  /\b(?:of the above|the above|the two above|both answers|both options|the other (?:two )?options?|all of these|none of these)\b/iu;

/** The right option of a question, when the question has options. */
const rightOf = (question: Question): string | undefined =>
  question.right === undefined ? undefined : question.options?.[question.right];

const others = (question: Question): string[] =>
  (question.options ?? []).filter((_option, at) => at !== question.right);

/** True when the right option is longer than each other option. */
const rightIsLongest = (question: Question): boolean => {
  const right = rightOf(question);
  return (
    right !== undefined &&
    others(question).every((option) => option.length + LONGER <= right.length)
  );
};

/**
 * Each option but the right one has one reason: it is wrong, or it is right
 * in part. A learner who picks it then sees why. One option at least is
 * plainly wrong.
 */
const reasonProblems = (name: string, question: Question): string[] => {
  const count = question.options?.length ?? 0;
  const partly = (question.partly ?? []).map((item) => item.at);
  const places = [...partly, ...(question.wrong ?? []).map((item) => item.at)];
  const missing = Array.from({ length: count }, (_item, at) => at).filter(
    (at) => at !== question.right && !places.includes(at)
  );
  return [
    ...(places.some((at) => at >= count)
      ? [`${name} gives a reason for an option that it does not have`]
      : []),
    ...(places.includes(question.right ?? -1)
      ? [`${name} calls its right option wrong, or right in part`]
      : []),
    ...(new Set(places).size === places.length
      ? []
      : [`${name} gives one option two reasons`]),
    ...(count > 2 && partly.length >= count - 1
      ? [`${name} has no option that is plainly wrong`]
      : []),
    ...(missing.length === 0
      ? []
      : [
          `${name} does not say why option ${missing.map((at) => at + 1).join(" and ")} is wrong, or right in part`,
        ]),
  ];
};

/** The right option is about as long as the others, and no option points at another. */
const cueProblems = (name: string, question: Question): string[] => {
  const options = question.options ?? [];
  const key = rightOf(question) ?? "";
  const longest = Math.max(...others(question).map((option) => option.length));
  return [
    ...(key.length > longest * MAX_RIGHT_LENGTH &&
    key.length > longest + LENGTH_SLACK
      ? [
          `${name} has a right option that is much longer than the others, so its length gives it away`,
        ]
      : []),
    ...(new Set(options).size === options.length
      ? []
      : [`${name} has the same option twice`]),
    ...options
      .filter((option) => POINTS_AT_OPTIONS.test(option))
      .map(
        (option) =>
          `${name} has an option that points at another option ("${option}"); the order of the options is not fixed`
      ),
  ];
};

/**
 * A question does not give its answer away, and an option that is right in
 * part is a real option. A question with no options has neither.
 */
const questionProblems = (name: string, question: Question): string[] => {
  if (question.options === undefined || question.right === undefined) {
    return question.partly === undefined && question.wrong === undefined
      ? []
      : [`${name} gives a reason for an option, but has no options`];
  }
  return [...cueProblems(name, question), ...reasonProblems(name, question)];
};

const predictionProblems = (step: Step): string[] => {
  const { predict } = step;
  if (predict === undefined) {
    return [];
  }
  if ((predict.options === undefined) !== (predict.right === undefined)) {
    return [
      `step "${step.id}" needs both options and the right one, or neither`,
    ];
  }
  if (
    predict.options !== undefined &&
    predict.right !== undefined &&
    predict.right >= predict.options.length
  ) {
    return [`step "${step.id}" calls an option right that it does not have`];
  }
  return questionProblems(`step "${step.id}": the prediction`, predict);
};

/** A recall question calls an option right that it has, and does not give it away. */
const recallProblems = (lesson: Lesson): string[] =>
  lesson.recall.flatMap((item) =>
    item.right >= item.options.length
      ? [
          `the recall question "${item.question}" calls an option right that it does not have`,
        ]
      : questionProblems(`the recall question "${item.question}"`, item)
  );

/**
 * Over a whole lesson, the longest option is not the right one most of the
 * time. A learner who picks the longest option must not pass.
 */
const lengthCueProblems = (lesson: Lesson): string[] => {
  const questions: Question[] = [
    ...lesson.steps.flatMap((step) =>
      step.predict?.options === undefined ? [] : [step.predict]
    ),
    ...lesson.recall,
  ];
  const longest = questions.filter(rightIsLongest).length;
  return questions.length > 0 && longest > questions.length * MAX_LONGEST_SHARE
    ? [
        `the right option is the longest option in ${longest} of ${questions.length} questions; make it the longest in half of them at most`,
      ]
    : [];
};

/** A fault and its clues are parts of the scene; no clue is at the fault. */
const diagnosisProblems = (step: Step): string[] => {
  const { diagnose } = step;
  if (diagnose === undefined) {
    return [];
  }
  const parts = new Set(step.scene.nodes.map((node) => node.id));
  const clues = Object.keys(diagnose.clues ?? {});
  return [
    ...(parts.has(diagnose.fault)
      ? []
      : [
          `step "${step.id}" has its fault at "${diagnose.fault}", which is not in its scene`,
        ]),
    ...clues
      .filter((part) => !parts.has(part))
      .map(
        (part) =>
          `step "${step.id}" has a clue at "${part}", which is not in its scene`
      ),
    ...(clues.includes(diagnose.fault)
      ? [`step "${step.id}" has a clue at its own fault`]
      : []),
    ...(step.scene.nodes.some(
      (node) => node.id === diagnose.fault && node.highlight
    )
      ? [
          `step "${step.id}" highlights the part that is its fault, so there is nothing to find`,
        ]
      : []),
  ];
};

/** A note points at a part of its own scene, and no part has two notes. */
const noteProblems = (step: Step): string[] => {
  const parts = new Set(step.scene.nodes.map((node) => node.id));
  const noted = new Set<string>();
  const problems: string[] = [];
  for (const paragraph of step.body) {
    if (typeof paragraph === "string") {
      continue;
    }
    if (!parts.has(paragraph.at)) {
      problems.push(
        `step "${step.id}" has a note at "${paragraph.at}", which is not in its scene`
      );
    }
    if (noted.has(paragraph.at)) {
      problems.push(`step "${step.id}" has two notes at "${paragraph.at}"`);
    }
    noted.add(paragraph.at);
  }
  return problems;
};

const textsOf = (step: Step): string[] => [
  step.label,
  ...step.body.map(wordsOf),
  step.callout,
  ...(step.predict
    ? [
        step.predict.question,
        step.predict.answer,
        ...(step.predict.options ?? []),
        ...(step.predict.partly ?? []).map((item) => item.why),
        ...(step.predict.wrong ?? []).map((item) => item.why),
      ]
    : []),
  ...(step.lever ? leverTexts(step.lever).map(withoutLeverTokens) : []),
  ...(step.explain
    ? [step.explain.question, step.explain.sample, ...step.explain.criteria]
    : []),
  ...(step.diagnose
    ? [
        step.diagnose.task,
        step.diagnose.found,
        step.diagnose.otherwise,
        ...Object.values(step.diagnose.clues ?? {}),
      ]
    : []),
];

/** The words of a recall question hold no number that is not a fact. */
const recallTextProblems = (lesson: Lesson, facts: FactRegistry): string[] =>
  lesson.recall
    .flatMap((item) => [
      item.question,
      item.answer,
      ...item.options,
      ...(item.partly ?? []).map((part) => part.why),
      ...(item.wrong ?? []).map((part) => part.why),
    ])
    .flatMap((text) => [
      ...factIdsIn(text)
        .filter((factId) => !(factId in facts))
        .map(
          (factId) => `a recall question refers to unknown fact "${factId}"`
        ),
      ...(DIGIT.test(withoutFacts(text))
        ? [
            `a recall question states a number in its text ("${text}"); make it a fact`,
          ]
        : []),
    ]);

const textProblems = (step: Step, facts: FactRegistry): string[] => {
  const problems: string[] = [];
  for (const text of textsOf(step)) {
    for (const factId of factIdsIn(text)) {
      if (!(factId in facts)) {
        problems.push(`step "${step.id}" refers to unknown fact "${factId}"`);
      }
    }
    if (DIGIT.test(withoutFacts(text))) {
      problems.push(
        `step "${step.id}" states a number in its text ("${text}"); make it a fact`
      );
    }
  }
  const claims = [
    ...step.body.map(wordsOf),
    step.callout,
    ...(step.predict ? [step.predict.question, step.predict.answer] : []),
  ];
  for (const text of claims) {
    if (ATTRIBUTION.test(text) && factIdsIn(text).length === 0) {
      problems.push(
        `step "${step.id}" reports a finding with no source ("${text}"); make it a fact`
      );
    }
  }
  for (const paragraph of step.body) {
    if (words(wordsOf(paragraph)) > MAX_PARAGRAPH_WORDS) {
      problems.push(
        `step "${step.id}" has a paragraph of more than ${MAX_PARAGRAPH_WORDS} words`
      );
    }
  }
  if (words(step.callout) > MAX_CALLOUT_WORDS) {
    problems.push(
      `step "${step.id}" has a callout of more than ${MAX_CALLOUT_WORDS} words`
    );
  }
  return problems;
};

/** A part keeps its kind for the whole lesson, so the engine can match it. */
const partProblems = (lesson: Lesson): string[] => {
  const kinds = new Map<string, string>();
  const problems: string[] = [];
  for (const step of lesson.steps) {
    const put = [
      ...(step.predict?.scene === undefined ? [] : [step.predict.scene]),
      ...(step.lever === undefined ? [] : sceneChangesOf(step.lever)),
    ];
    const nodes = [
      ...step.scene.nodes,
      ...put.flatMap((change) =>
        (change.put ?? []).filter((part) => part.type === "node")
      ),
    ];
    for (const node of nodes) {
      const earlier = kinds.get(node.id);
      if (earlier !== undefined && earlier !== node.kind) {
        problems.push(
          `part "${node.id}" is a ${earlier} and later a ${node.kind} (step "${step.id}")`
        );
      }
      kinds.set(node.id, node.kind);
    }
  }
  return problems;
};

/** The one label a link between an agent and a model may have. */
export const RUNS_ON = "runs on";

/**
 * An agent block already holds its model. A scene shows which model an
 * agent uses with one link from the agent to the model, named "runs on";
 * any other link would show the model a second time, outside the agent.
 */
const agentModelProblems = (step: Step): string[] => {
  const kinds = new Map(step.scene.nodes.map((node) => [node.id, node.kind]));
  return step.scene.links.flatMap((link) => {
    const from = kinds.get(link.from);
    const to = kinds.get(link.to);
    const joins =
      (from === "agent" && to === "model") ||
      (from === "model" && to === "agent");
    if (!joins || (from === "agent" && link.label === RUNS_ON)) {
      return [];
    }
    return [
      `step "${step.id}": link "${link.id}" joins an agent and a model; only a link "${RUNS_ON}" from the agent to the model may`,
    ];
  });
};

const CHAT_APP = /chat app/iu;
const NOT_AN_AGENT = /model|session/iu;

/**
 * Model, harness and agent stay three things. A chat app is an app: it has
 * no loop. An agent is not named for its model or for one of its runs. A
 * harness runs a model, so a scene with a harness has a model; an agent
 * block already holds its own harness.
 */
const harnessProblems = (step: Step): string[] => {
  const { nodes } = step.scene;
  const hasModel = nodes.some((node) => node.kind === "model");
  return nodes.flatMap((node) => {
    const at = `step "${step.id}": part "${node.id}"`;
    if (CHAT_APP.test(node.label) && node.kind !== "app") {
      return [`${at} is named a chat app but is a ${node.kind}`];
    }
    if (node.kind === "agent" && NOT_AN_AGENT.test(node.label)) {
      return [`${at} is an agent named "${node.label}"; name it as an agent`];
    }
    if (node.kind === "harness" && !hasModel) {
      return [`${at} is a harness with no model to run`];
    }
    return [];
  });
};

const JUDGE_NAME = /judge|grader/iu;
const GUARDRAIL_NAME = /guardrail|limit|permission/iu;

/**
 * A judge and a hard check stay two things. A part named a judge is a
 * judge, which carries a model, or an agent. A part named a guardrail or a
 * limit is a guardrail: it acts before the action, not on the work.
 */
const checkProblems = (step: Step): string[] =>
  step.scene.nodes.flatMap((node) => {
    const at = `step "${step.id}": part "${node.id}"`;
    if (
      JUDGE_NAME.test(node.label) &&
      node.kind !== "judge" &&
      node.kind !== "agent"
    ) {
      return [`${at} is named a judge but is a ${node.kind}`];
    }
    if (
      GUARDRAIL_NAME.test(node.label) &&
      (node.kind === "check" || node.kind === "judge")
    ) {
      return [`${at} is named a guardrail but is a ${node.kind}`];
    }
    return [];
  });

/** The kinds that keep what a part writes to them, and send no answer. */
const KEEPS: ReadonlySet<string> = new Set(["repository", "window"]);

/**
 * A written flow shows every message. Each message starts at the part where
 * the last one arrived. Three messages may start elsewhere: one that brings
 * more to the part that holds the work, the first message of a part the flow
 * did not touch yet, and the next message of a part that wrote to a context
 * or a repository, which send no answer. Any other jump hides a message: a
 * request with no result, or a result that no part asked for.
 */
const flowGaps = (scene: Scene): string[] => {
  const links = new Map(
    scene.links.filter((link) => !link.dashed).map((link) => [link.id, link])
  );
  const kinds = new Map(scene.nodes.map((node) => [node.id, node.kind]));
  const hops = scene.flow.flatMap((hop) => {
    const link = links.get(hop.on);
    return link === undefined ? [] : [link];
  });
  const touched = new Set<string>();
  const gaps: string[] = [];
  for (const [at, next] of hops.entries()) {
    const last = hops[at - 1];
    if (last !== undefined) {
      const follows = next.from === last.to || next.to === last.to;
      const afterWrite =
        next.from === last.from && KEEPS.has(kinds.get(last.to) ?? "");
      if (!(follows || afterWrite) && touched.has(next.from)) {
        gaps.push(
          `the flow goes from "${last.id}" (${last.from} to ${last.to}) to "${next.id}" (${next.from} to ${next.to}), and no message leaves "${last.to}" between them`
        );
      }
    }
    touched.add(next.from).add(next.to);
  }
  return gaps;
};

const HISTORY_NAME = /^history$/iu;

/**
 * A history goes with each call. A figure that shows an app save to its
 * history also shows the history go back to that app, so the reader sees
 * that the app sends all of it again. The link can be dashed, for a call
 * that leaves the history out.
 */
const historyProblems = (step: Step): string[] => {
  const nodes = new Map(step.scene.nodes.map((node) => [node.id, node]));
  return step.scene.links.flatMap((link) => {
    const to = nodes.get(link.to);
    const saves =
      nodes.get(link.from)?.kind === "app" &&
      to?.kind === "repository" &&
      HISTORY_NAME.test(to.label);
    const sent = step.scene.links.some(
      (other) => other.from === link.to && other.to === link.from
    );
    return saves && !sent
      ? [
          `step "${step.id}": "${link.from}" saves to the history "${link.to}", and no link sends that history back to "${link.from}"`,
        ]
      : [];
  });
};

const flowProblems = (step: Step): string[] => [
  ...flowGaps(step.scene).map((gap) => `step "${step.id}": ${gap}`),
  ...(step.lever === undefined ? [] : sceneChangesOf(step.lever)).flatMap(
    (change) =>
      flowGaps(alter(step.scene, change)).map(
        (gap) => `step "${step.id}", a lever change: ${gap}`
      )
  ),
];

/**
 * The figure turns the grid: a column and a row run as the two slanted
 * lines. Two parts the same number of columns and rows apart stand one
 * above the other on the page, so a link between them runs straight up,
 * through the name of the lower part and under the messages of the flow.
 */
const uprightLinks = (scene: Scene): string[] => {
  const places = new Map(scene.nodes.map((node) => [node.id, node.at]));
  return scene.links.flatMap((link) => {
    const from = places.get(link.from);
    const to = places.get(link.to);
    if (from === undefined || to === undefined) {
      return [];
    }
    const columns = to.x - from.x;
    return columns !== 0 && columns === to.y - from.y
      ? [
          `link "${link.id}" joins "${link.from}" and "${link.to}" on a diagonal of the grid, so it runs straight up the page through a name; move a part`,
        ]
      : [];
  });
};

/** No link runs straight up the page, in a step, a lever change or a question. */
const layoutProblems = (lesson: Lesson): string[] =>
  lesson.steps.flatMap((step, at) => {
    const before = lesson.steps[at - 1];
    const asked = step.predict?.scene;
    return [
      ...uprightLinks(step.scene).map(
        (problem) => `step "${step.id}": ${problem}`
      ),
      ...(step.lever === undefined ? [] : sceneChangesOf(step.lever)).flatMap(
        (change) =>
          uprightLinks(alter(step.scene, change)).map(
            (problem) => `step "${step.id}", a lever change: ${problem}`
          )
      ),
      ...(asked === undefined || before === undefined
        ? []
        : uprightLinks(alter(before.scene, asked)).map(
            (problem) =>
              `step "${step.id}", the figure of its question: ${problem}`
          )),
    ];
  });

const duplicateStepIds = (lesson: Lesson): string[] => {
  const seen = new Set<string>();
  const problems: string[] = [];
  for (const step of lesson.steps) {
    if (seen.has(step.id)) {
      problems.push(`step id "${step.id}" is used more than once`);
    }
    seen.add(step.id);
  }
  return problems;
};

export const lessonProblems = (
  input: unknown,
  facts: FactRegistry
): string[] => {
  const parsed = lessonSchema.safeParse(input);
  if (!parsed.success) {
    return parsed.error.issues.map(
      (issue) => `${issue.path.join(".")}: ${issue.message}`
    );
  }
  const lesson = parsed.data;
  const problems = [
    ...duplicateStepIds(lesson),
    ...partProblems(lesson),
    ...askedSceneProblems(lesson),
    ...layoutProblems(lesson),
    ...recallProblems(lesson),
    ...lengthCueProblems(lesson),
    ...recallTextProblems(lesson, facts),
  ];
  if (lesson.steps.at(-1)?.chapter !== "recap") {
    problems.push("the last step is not a recap");
  }
  for (const step of lesson.steps) {
    problems.push(
      ...textProblems(step, facts),
      ...leverProblems(step),
      ...predictionProblems(step),
      ...diagnosisProblems(step),
      ...agentModelProblems(step),
      ...harnessProblems(step),
      ...checkProblems(step),
      ...flowProblems(step),
      ...historyProblems(step),
      ...noteProblems(step),
      ...check(step.scene).map((problem) => `step "${step.id}": ${problem}`)
    );
  }
  return problems;
};
