import { scene } from "@factories/scene/build";
import { still } from "@factories/scene/frame";
import {
  agent,
  app,
  check,
  flow,
  guardrail,
  harness,
  hop,
  human,
  judge,
  link,
  model,
  repository,
  tool,
} from "@factories/scene/kit";
import { extentOf, toSvg } from "@factories/scene/svg";
import { lightTheme } from "@factories/scene/theme";
import { describe, expect, it } from "vitest";
import {
  CHECKED_UNTIL,
  isChecked,
  LESSONS,
  LEVELS,
  MODULES,
  recallFor,
} from "./course.ts";
import { courseMarkdown } from "./export.ts";
import type { FactRegistry } from "./facts.ts";
import { FACTS, factIdsIn, staleFacts, withoutFacts } from "./facts.ts";
import { lessonProblems, RUNS_ON } from "./rules.ts";
import type { Lesson } from "./schema.ts";

const picture = scene(
  human("you", { at: [0, 0] }),
  model("model", { at: [1, 0] }),
  link("ask", "you", "model")
);

const sound: Lesson = {
  difficulty: "beginner",
  id: "a-lesson",
  minutes: 5,
  module: "01-the-model-call",
  recall: [
    {
      answer: "The model answers.",
      options: ["A person", "The model"],
      question: "Who answers?",
      right: 1,
      wrong: [{ at: 0, why: "A person asks." }],
    },
    {
      answer: "You ask.",
      options: ["A person", "The model"],
      question: "Who asks?",
      right: 0,
      wrong: [{ at: 1, why: "The model answers." }],
    },
  ],
  reviewedAt: "2026-12-04",
  steps: [
    {
      body: ["A first step."],
      callout: "A remark.",
      chapter: "setup",
      id: "first",
      label: "First",
      scene: picture,
    },
    {
      body: ["A second step."],
      callout: "A remark.",
      chapter: "problem",
      id: "second",
      label: "Second",
      scene: picture,
    },
    {
      body: ["A last step."],
      callout: "A remark.",
      chapter: "recap",
      id: "last",
      label: "Last",
      scene: picture,
    },
  ],
  subtitle: "A subtitle",
  title: "A lesson",
  volatility: "evergreen",
};

const withStep = (
  index: number,
  change: Partial<Lesson["steps"][number]>
): Lesson => ({
  ...sound,
  steps: sound.steps.map((step, at) =>
    at === index ? { ...step, ...change } : step
  ),
});

const someFacts: FactRegistry = {
  "old.fast": {
    asOf: "2026-01",
    reviewedAt: "2026-01-10",
    source: { read: "2026-01-10", standing: "primary", url: "https://a.test" },
    value: "about forty hours",
    volatility: "fast",
  },
  "old.evergreen": {
    asOf: "2020-01",
    reviewedAt: "2020-01-10",
    source: { read: "2020-01-10", standing: "primary", url: "https://b.test" },
    value: "stateless",
    volatility: "evergreen",
  },
  "new.fast": {
    asOf: "2026-11",
    reviewedAt: "2026-11-20",
    source: {
      read: "2026-11-20",
      standing: "secondary",
      url: "https://c.test",
    },
    value: "a few",
    volatility: "fast",
  },
};

describe("the content rules", () => {
  it("accept a sound lesson", () => {
    expect(lessonProblems(sound, {})).toEqual([]);
  });

  it("reject a lesson that does not match the schema", () => {
    expect(lessonProblems({ ...sound, id: "Not An Id" }, {})).not.toEqual([]);
    expect(lessonProblems({ ...sound, steps: [] }, {})).not.toEqual([]);
  });

  it("want a recap as the last step", () => {
    expect(lessonProblems(withStep(2, { chapter: "insight" }), {})).toEqual([
      "the last step is not a recap",
    ]);
  });

  it("want unique step ids", () => {
    expect(lessonProblems(withStep(1, { id: "first" }), {})).toEqual([
      'step id "first" is used more than once',
    ]);
  });

  it("refuse a number in the text", () => {
    const problems = lessonProblems(
      withStep(0, { body: ["It runs for 40 hours."] }),
      {}
    );
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain("make it a fact");
  });

  it("accept a number that comes from a known fact", () => {
    const body = ["It runs for {{fact:old.fast}}."];
    expect(lessonProblems(withStep(0, { body }), someFacts)).toEqual([]);
    expect(lessonProblems(withStep(0, { body }), {})).toEqual([
      'step "first" refers to unknown fact "old.fast"',
    ]);
  });

  it("refuse a reported finding with no fact", () => {
    const body = ["One team reports that its runs got cheaper."];
    const problems = lessonProblems(withStep(0, { body }), {});
    expect(problems).toHaveLength(1);
    expect(problems[0]).toContain("reports a finding with no source");
  });

  it("accept a reported finding that holds a fact", () => {
    const body = ["One team reports {{fact:old.fast}} cheaper runs."];
    expect(lessonProblems(withStep(0, { body }), someFacts)).toEqual([]);
    const report = ["A report says the work is done."];
    expect(lessonProblems(withStep(0, { body: report }), {})).toEqual([]);
  });

  it("limit the length of a paragraph and of a callout", () => {
    const long = Array.from({ length: 50 }, () => "word").join(" ");
    expect(lessonProblems(withStep(0, { body: [long] }), {})).toHaveLength(1);
    expect(lessonProblems(withStep(0, { callout: long }), {})).toHaveLength(1);
  });

  it("accept a lever whose numbers stand in its tokens", () => {
    const lever = {
      kind: "cut" as const,
      bars: [1, 2, 3],
      label: "Input sent, turn by turn",
      outcome: "It stops at turn {{value}}. Turns never sent: {{rest}}.",
      prompt: "A limit of {{value}} turns.",
      start: 2,
      unit: "Turn",
    };
    expect(lessonProblems(withStep(1, { lever }), {})).toEqual([]);
  });

  it("refuse a lever that starts past its bars, names no number or an unknown token", () => {
    const lever = {
      kind: "cut" as const,
      bars: [1, 2, 3],
      label: "Input sent",
      outcome: "It stops at turn {{turn}}.",
      prompt: "A limit of some turns.",
      start: 4,
      unit: "Turn",
    };
    const problems = lessonProblems(withStep(1, { lever }), {});
    expect(problems.some((text) => text.includes("past the last"))).toBe(true);
    expect(problems.some((text) => text.includes("no {{value}}"))).toBe(true);
    expect(problems.some((text) => text.includes("does not know"))).toBe(true);
  });

  it("refuse a number in the text of a lever", () => {
    const lever = {
      kind: "cut" as const,
      bars: [1, 2, 3],
      label: "Input sent",
      outcome: "It stops at turn {{value}} of 3.",
      prompt: "A limit of {{value}} turns.",
      start: 2,
      unit: "Turn",
    };
    expect(lessonProblems(withStep(1, { lever }), {})).toHaveLength(1);
  });

  it("accept a dial, a choice and a row of switches", () => {
    const dial = {
      goal: { found: "Two turns cost the least.", reading: "cheap" },
      kind: "dial" as const,
      min: 1,
      outcome: "The cost",
      prompt: "Run {{value}} turns.",
      readings: ["cheap", 4, 9],
      start: 2,
      task: "Find the cheap run.",
      unit: "×",
    };
    const choice = {
      kind: "choice" as const,
      options: [
        { label: "You", reading: "asks", spot: ["you"] },
        { label: "Model", reading: "answers" },
      ],
      outcome: "What it does",
      prompt: "Pick a part",
    };
    const switches = {
      kind: "switches" as const,
      otherwise: "no",
      outcome: "The harm can complete",
      prompt: "Abilities",
      rules: [{ on: [0, 1], reading: "yes" }],
      switches: [
        { label: "Files", on: true },
        { label: "Mail", on: false },
      ],
    };
    for (const lever of [dial, choice, switches]) {
      expect(lessonProblems(withStep(1, { lever }), {})).toEqual([]);
    }
  });

  it("refuse a lever that starts off its values, or has a goal out of reach", () => {
    const lever = {
      goal: { found: "Found.", reading: "never" },
      kind: "dial" as const,
      min: 1,
      outcome: "The cost",
      prompt: "Run {{value}} turns.",
      readings: ["cheap", "costly"],
      start: 3,
    };
    const problems = lessonProblems(withStep(1, { lever }), {});
    expect(problems.some((text) => text.includes("no reading"))).toBe(true);
    expect(problems.some((text) => text.includes("can reach"))).toBe(true);
  });

  it("refuse a lever that opens on its goal", () => {
    const lever = {
      goal: { found: "Found.", reading: "cheap" },
      kind: "dial" as const,
      min: 1,
      outcome: "The cost",
      prompt: "Run {{value}} turns.",
      readings: ["cheap", "costly"],
      start: 1,
    };
    const problems = lessonProblems(withStep(1, { lever }), {});
    expect(problems.some((text) => text.includes("nothing to find"))).toBe(
      true
    );
  });

  it("refuse an option or a rule that points at nothing", () => {
    const choice = {
      kind: "choice" as const,
      options: [
        { label: "You", reading: "asks", spot: ["nobody"] },
        { label: "Model", reading: "answers" },
      ],
      outcome: "What it does",
      prompt: "Pick a part",
      start: 2,
    };
    const switches = {
      kind: "switches" as const,
      otherwise: "no",
      outcome: "The harm",
      prompt: "Abilities",
      rules: [{ on: [2], reading: "yes" }],
      switches: [
        { label: "Files", on: true },
        { label: "Mail", on: false },
      ],
    };
    expect(lessonProblems(withStep(1, { lever: choice }), {})).toHaveLength(2);
    expect(lessonProblems(withStep(1, { lever: switches }), {})).toHaveLength(
      1
    );
  });

  it("want a lever to change only parts of its own scene", () => {
    const busy = {
      label: "Busy",
      reading: "busy",
      scene: { put: [model("model", { at: [1, 0], note: "busy" })] },
    };
    const choice = {
      kind: "choice" as const,
      options: [{ label: "Quiet", reading: "quiet" }, busy],
      outcome: "The model",
      prompt: "Pick a load",
    };
    expect(lessonProblems(withStep(1, { lever: choice }), {})).toEqual([]);
    const broken = {
      ...choice,
      options: [
        {
          label: "Gone",
          reading: "gone",
          scene: { put: [link("late", "model", "nobody")], take: ["ghost"] },
        },
        busy,
      ],
    };
    expect(lessonProblems(withStep(1, { lever: broken }), {})).toHaveLength(2);
    const dial = {
      follow: { part: "nobody" },
      kind: "dial" as const,
      min: 1,
      outcome: "Load",
      prompt: "Run {{value}} calls",
      readings: ["low", "high"],
      start: 1,
    };
    expect(lessonProblems(withStep(1, { lever: dial }), {})).toHaveLength(1);
  });

  it("want the figure of a question to change only the step before it", () => {
    const predict = { answer: "The model.", question: "Who answers?" };
    const setup = { put: [model("model", { at: [1, 0], note: "busy" })] };
    expect(
      lessonProblems(withStep(1, { predict: { ...predict, scene: setup } }), {})
    ).toEqual([]);
    const broken = { put: [link("late", "model", "nobody")], take: ["ghost"] };
    expect(
      lessonProblems(
        withStep(1, { predict: { ...predict, scene: broken } }),
        {}
      )
    ).toHaveLength(2);
    expect(
      lessonProblems(withStep(0, { predict: { ...predict, scene: setup } }), {})
    ).toHaveLength(1);
  });

  it("want a note at a part of the scene, one note for each part", () => {
    const note = (at: string) => ({ at, text: "About this part." });
    expect(lessonProblems(withStep(1, { body: [note("you")] }), {})).toEqual(
      []
    );
    expect(
      lessonProblems(withStep(1, { body: [note("nobody")] }), {})
    ).toHaveLength(1);
    expect(
      lessonProblems(withStep(1, { body: [note("you"), note("you")] }), {})
    ).toHaveLength(1);
  });

  it("want the options of a prediction and the right one together", () => {
    const predict = { answer: "The model.", question: "Who answers?" };
    const options = ["You", "The model"];
    expect(
      lessonProblems(withStep(1, { predict: { ...predict, options } }), {})
    ).toHaveLength(1);
    expect(
      lessonProblems(
        withStep(1, { predict: { ...predict, options, right: 2 } }),
        {}
      )
    ).toHaveLength(1);
    expect(
      lessonProblems(
        withStep(1, {
          predict: {
            ...predict,
            options,
            right: 1,
            wrong: [{ at: 0, why: "You ask." }],
          },
        }),
        {}
      )
    ).toEqual([]);
  });

  it("refuse a right option that its length gives away", () => {
    const predict = {
      answer: "A check.",
      options: ["A promise", "The output of a check that returns pass or fail"],
      question: "What do you ask for?",
      right: 1,
      wrong: [{ at: 0, why: "A promise proves nothing." }],
    };
    expect(lessonProblems(withStep(1, { predict }), {})).toHaveLength(1);
    const even = { ...predict, options: ["A promise", "A check"] };
    expect(lessonProblems(withStep(1, { predict: even }), {})).toEqual([]);
  });

  it("refuse a lesson in which the longest option is right most of the time", () => {
    const question = {
      answer: "The model answers.",
      options: ["You do", "The model does"],
      question: "Who answers?",
      right: 1,
      wrong: [{ at: 0, why: "You ask." }],
    };
    const again = { ...question, question: "Who answers then?" };
    expect(
      lessonProblems({ ...sound, recall: [question, again] }, {})
    ).toHaveLength(1);
  });

  it("refuse an option that points at another option", () => {
    const predict = {
      answer: "The model.",
      options: ["You", "The model", "None of these"],
      question: "Who answers?",
      right: 1,
      wrong: [
        { at: 0, why: "You ask." },
        { at: 2, why: "One of them answers." },
      ],
    };
    expect(lessonProblems(withStep(1, { predict }), {})).toHaveLength(1);
  });

  it("want one reason for each option but the right one", () => {
    const predict = {
      answer: "The model.",
      options: ["A person", "The model", "The harness"],
      question: "Who answers?",
      right: 1,
    };
    const person = [{ at: 0, why: "A person asks." }];
    const sender = [{ at: 2, why: "It sends the answer on." }];
    const problems = (change: object) =>
      lessonProblems(withStep(1, { predict: { ...predict, ...change } }), {});
    expect(problems({ partly: sender, wrong: person })).toEqual([]);
    expect(problems({ wrong: [...person, ...sender] })).toEqual([]);
    // No reason for the harness; a reason for the right option; an option
    // that the question does not have; two reasons for one option.
    expect(problems({ wrong: person })).toHaveLength(1);
    expect(
      problems({ partly: sender, wrong: [...person, { at: 1, why: "No." }] })
    ).toHaveLength(1);
    expect(
      problems({ partly: sender, wrong: [...person, { at: 3, why: "No." }] })
    ).toHaveLength(1);
    expect(
      problems({ partly: sender, wrong: [...person, ...sender] })
    ).toHaveLength(1);
    // Each wrong option right in part leaves no plain mistake.
    expect(problems({ partly: [...person, ...sender] })).toHaveLength(1);
    // A reason is text of the lesson: no number in it.
    expect(
      problems({ partly: sender, wrong: [{ at: 0, why: "A person asks 3." }] })
    ).toHaveLength(1);
  });

  it("want two recall questions, each with a right option that it has", () => {
    const [first] = sound.recall;
    expect(lessonProblems({ ...sound, recall: [first] }, {})).not.toEqual([]);
    expect(
      lessonProblems({ ...sound, recall: [first, { ...first, right: 2 }] }, {})
    ).toHaveLength(1);
    const numbered = { ...first, answer: "The model answers 3 times." };
    expect(
      lessonProblems({ ...sound, recall: [first, numbered] }, {})
    ).toHaveLength(1);
  });

  it("want an explanation with a sample and at least two criteria", () => {
    const explain = {
      criteria: ["It names the model.", "It gives a reason."],
      question: "Why does the model answer?",
      sample: "The model answers because the app calls it.",
    };
    expect(lessonProblems(withStep(1, { explain }), {})).toEqual([]);
    expect(
      lessonProblems(
        withStep(1, { explain: { ...explain, criteria: ["One only."] } }),
        {}
      )
    ).not.toEqual([]);
    expect(
      lessonProblems(
        withStep(1, { explain: { ...explain, sample: "It takes 2 calls." } }),
        {}
      )
    ).toHaveLength(1);
  });

  it("want a fault at a part of the scene that the step does not give away", () => {
    const diagnose = {
      clues: { you: "You only asked." },
      fault: "model",
      found: "The model made up the answer.",
      otherwise: "This part did its work.",
      task: "The answer is wrong. Find the part that failed first.",
    };
    expect(lessonProblems(withStep(1, { diagnose }), {})).toEqual([]);
    expect(
      lessonProblems(withStep(1, { diagnose: { ...diagnose, fault: "x" } }), {})
    ).toHaveLength(1);
    expect(
      lessonProblems(
        withStep(1, { diagnose: { ...diagnose, clues: { x: "No." } } }),
        {}
      )
    ).toHaveLength(1);
    expect(
      lessonProblems(
        withStep(1, { diagnose: { ...diagnose, clues: { model: "No." } } }),
        {}
      )
    ).toHaveLength(1);
    const lit = scene(
      human("you", { at: [0, 0] }),
      model("model", { at: [1, 0], highlight: true }),
      link("ask", "you", "model")
    );
    expect(
      lessonProblems(withStep(1, { diagnose, scene: lit }), {})
    ).toHaveLength(1);
  });

  it("report a broken scene with its step", () => {
    const broken = scene(human("you", { at: [0, 0] }), link("ask", "you", "x"));
    expect(lessonProblems(withStep(1, { scene: broken }), {})).toEqual([
      'step "second": link "ask" joins "x", which is not a node',
    ]);
  });

  it("want a part to keep its kind through a lesson", () => {
    const changed = scene(
      app("you", { at: [0, 0] }),
      model("model", { at: [1, 0] }),
      link("ask", "you", "model")
    );
    expect(lessonProblems(withStep(1, { scene: changed }), {})).toEqual([
      'part "you" is a human and later a app (step "second")',
      'part "you" is a app and later a human (step "last")',
    ]);
  });
});

describe("agents and models", () => {
  it("want a link between an agent and a model to say that the agent runs on it", () => {
    const calls = scene(
      agent("worker", { at: [0, 0] }),
      model("model", { at: [1, 0] }),
      link("use", "worker", "model", { label: "calls" })
    );
    const runsOn = scene(
      agent("worker", { at: [0, 0] }),
      model("model", { at: [1, 0] }),
      link("use", "worker", "model", { label: RUNS_ON })
    );
    expect(lessonProblems(withStep(1, { scene: calls }), {})).toEqual([
      'step "second": link "use" joins an agent and a model; only a link "runs on" from the agent to the model may',
    ]);
    expect(lessonProblems(withStep(1, { scene: runsOn }), {})).toEqual([]);
  });
});

describe("model, harness and agent", () => {
  it("want a chat app to be an app, an agent named as one, and a harness with a model", () => {
    const mixed = scene(
      harness("chat", { at: [0, 0], label: "Chat app" }),
      agent("run", { at: [1, 0], label: "Session" }),
      link("start", "chat", "run")
    );
    expect(lessonProblems(withStep(1, { scene: mixed }), {})).toEqual([
      'step "second": part "chat" is named a chat app but is a harness',
      'step "second": part "run" is an agent named "Session"; name it as an agent',
    ]);
    const alone = scene(harness("loop", { at: [0, 0] }));
    expect(lessonProblems(withStep(1, { scene: alone }), {})).toEqual([
      'step "second": part "loop" is a harness with no model to run',
    ]);
  });
});

describe("a written flow", () => {
  const parts = [
    human("you", { at: [0, 0] }),
    agent("worker", { at: [1, 0] }),
    check("rule", { at: [1, 1] }),
    tool("orders", { at: [0, 1] }),
    link("ask", "you", "worker"),
    link("stop", "worker", "rule"),
    link("compare", "rule", "orders"),
    link("total", "orders", "rule"),
    link("verdict", "rule", "worker"),
    link("reply", "worker", "you"),
  ];

  it("refuses a request with no result before the next message", () => {
    const jumps = scene(
      ...parts,
      flow(hop("ask"), hop("stop"), hop("compare"), hop("verdict"))
    );
    expect(lessonProblems(withStep(1, { scene: jumps }), {})).toEqual([
      'step "second": the flow goes from "compare" (rule to orders) to "verdict" (rule to worker), and no message leaves "orders" between them',
    ]);
  });

  it("accepts a flow in which each message starts where the last one arrived", () => {
    const whole = scene(
      ...parts,
      flow(
        hop("ask"),
        hop("stop"),
        hop("compare"),
        hop("total"),
        hop("verdict"),
        hop("reply")
      )
    );
    expect(lessonProblems(withStep(1, { scene: whole }), {})).toEqual([]);
  });

  it("accepts a new sender, more for the part that holds the work, and a write with no answer", () => {
    const mixed = scene(
      human("you", { at: [0, 0] }),
      agent("worker", { at: [1, 0] }),
      repository("notes", { at: [1, 1] }),
      repository("files", { at: [2, 0] }),
      human("stranger", { at: [2, 1] }),
      link("ask", "you", "worker"),
      link("load", "files", "worker"),
      link("keep", "worker", "notes"),
      link("reply", "worker", "you"),
      link("mail", "stranger", "you"),
      flow(hop("ask"), hop("load"), hop("keep"), hop("reply"), hop("mail"))
    );
    expect(lessonProblems(withStep(1, { scene: mixed }), {})).toEqual([]);
  });

  it("looks only at the links that carry work", () => {
    const off = scene(
      ...parts.filter((part) => part.id !== "compare" && part.id !== "total"),
      link("compare", "rule", "orders", { dashed: true }),
      link("total", "orders", "rule", { dashed: true }),
      flow(hop("ask"), hop("stop"), hop("compare"), hop("verdict"))
    );
    expect(lessonProblems(withStep(1, { scene: off }), {})).toEqual([]);
  });
});

describe("a history", () => {
  const chat = [
    human("you", { at: [0, 0] }),
    app("app", { at: [1, 0] }),
    repository("history", { at: [1, 1], label: "History" }),
    link("ask", "you", "app"),
    link("save", "app", "history"),
  ];

  it("refuses a history that an app saves and does not send again", () => {
    expect(lessonProblems(withStep(1, { scene: scene(...chat) }), {})).toEqual([
      'step "second": "app" saves to the history "history", and no link sends that history back to "app"',
    ]);
  });

  it("accepts a history that goes back to the app, also on a dashed link", () => {
    const sent = scene(
      ...chat,
      link("again", "history", "app", { dashed: true })
    );
    expect(lessonProblems(withStep(1, { scene: sent }), {})).toEqual([]);
  });
});

describe("checks, judges and guardrails", () => {
  it("wants a judge drawn with its model, and a limit drawn as a guardrail", () => {
    const mixed = scene(
      check("grade", { at: [0, 0], label: "Judge" }),
      check("cap", { at: [1, 0], label: "Spending limit" })
    );
    expect(lessonProblems(withStep(1, { scene: mixed }), {})).toEqual([
      'step "second": part "grade" is named a judge but is a check',
      'step "second": part "cap" is named a guardrail but is a check',
    ]);
    const kept = scene(
      judge("grade", { at: [0, 0], label: "Judge" }),
      guardrail("cap", { at: [1, 0], label: "Spending limit" })
    );
    expect(lessonProblems(withStep(1, { scene: kept }), {})).toEqual([]);
  });
});

describe("the place of the parts", () => {
  it("refuses a link that runs straight up the page", () => {
    const upright = scene(
      human("you", { at: [0, 0] }),
      model("model", { at: [1, 1] }),
      link("ask", "you", "model")
    );
    expect(lessonProblems(withStep(1, { scene: upright }), {})).toEqual([
      'step "second": link "ask" joins "you" and "model" on a diagonal of the grid, so it runs straight up the page through a name; move a part',
    ]);
  });

  it("accepts a link along the grid, and one that runs across the page", () => {
    const flat = scene(
      human("you", { at: [0, 1] }),
      model("model", { at: [1, 1] }),
      tool("search", { at: [2, 0], label: "Search" }),
      link("ask", "you", "model"),
      link("call", "model", "search")
    );
    expect(lessonProblems(withStep(1, { scene: flat }), {})).toEqual([]);
  });
});

describe("facts", () => {
  it("finds and removes fact references in a text", () => {
    const text = "From {{fact:a.b}} to {{fact:c-d}}.";
    expect(factIdsIn(text)).toEqual(["a.b", "c-d"]);
    expect(withoutFacts(text)).toBe("From  to .");
  });

  it("calls a fast fact stale after the limit, and never an evergreen one", () => {
    expect(staleFacts(someFacts, "2026-12-04", 90)).toEqual(["old.fast"]);
    expect(staleFacts(someFacts, "2026-11-21", 90)).toEqual(["old.fast"]);
    expect(staleFacts(someFacts, "2026-02-01", 90)).toEqual([]);
  });
});

describe("the course", () => {
  it("opens the lessons up to the last one a person checked", () => {
    const open = LESSONS.map((lesson) => isChecked(lesson.id));
    const last = LESSONS.findIndex((lesson) => lesson.id === CHECKED_UNTIL);
    expect(last).toBeGreaterThanOrEqual(0);
    expect(open).toStrictEqual(LESSONS.map((_lesson, at) => at <= last));
    expect(isChecked("no-such-lesson")).toBe(false);
  });

  it("shows the agent block first in the step that says what it is", () => {
    const first = LESSONS.flatMap((lesson) =>
      lesson.steps.map((step) => ({ lesson: lesson.id, step }))
    ).find(({ step }) =>
      step.scene.nodes.some((node) => node.kind === "agent")
    );
    expect(first && `${first.lesson}/${first.step.id}`).toBe(
      "the-loop/one-block-for-an-agent"
    );
  });

  it("shows the settings on the model first in the step after both are set", () => {
    const steps = LESSONS.flatMap((lesson) =>
      lesson.steps.map((step) => ({ lesson: lesson.id, step }))
    );
    const place = steps.findIndex(({ step }) =>
      step.scene.nodes.some((node) => node.block === "model")
    );
    const first = steps[place];
    expect(first && `${first.lesson}/${first.step.id}`).toBe(
      "dials-and-shapes/almost-the-right-shape"
    );
    // From that step on, no setting stands beside a model, and no model
    // is drawn without its settings.
    const late = steps
      .slice(place)
      .flatMap(({ step }) => step.scene.nodes)
      .filter((node) => node.kind === "setting" || node.block === "core");
    expect(late).toEqual([]);
  });

  it("has at least one lesson", () => {
    expect(LESSONS.length).toBeGreaterThan(0);
  });

  it("gives every lesson an id of its own", () => {
    const ids = LESSONS.map((lesson) => lesson.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("puts every module on a level that exists", () => {
    const levels = new Set(LEVELS.map((level) => level.number));
    expect(MODULES.every((module) => levels.has(module.level))).toBe(true);
  });

  it("gives every lesson of every module an id of its own", () => {
    const ids = MODULES.flatMap((module) =>
      module.lessons.map((lesson) => lesson.id)
    );
    expect(new Set(ids).size).toBe(ids.length);
  });

  it("keeps published lessons in the order of the modules", () => {
    const order = MODULES.flatMap((module) =>
      module.lessons.map((lesson) => lesson.id)
    );
    const places = LESSONS.map((lesson) => order.indexOf(lesson.id));
    expect(places).toEqual(places.toSorted((first, second) => first - second));
  });

  it("gives every module at least one outcome", () => {
    expect(MODULES.every((module) => module.outcomes.length > 0)).toBe(true);
  });

  it("opens the first lesson with no recall question", () => {
    expect(recallFor(LESSONS[0]?.id ?? "")).toEqual([]);
    expect(recallFor("no-such-lesson")).toEqual([]);
  });

  it("opens every later lesson with questions about earlier lessons only", () => {
    for (const [index, lesson] of LESSONS.entries()) {
      const asked = recallFor(lesson.id);
      const places = asked.map((item) => LESSONS.indexOf(item.lesson));
      expect(places.every((place) => place >= 0 && place < index)).toBe(true);
      expect(new Set(places).size).toBe(places.length);
      expect(asked.length).toBe(
        [1, 5, 13].filter((back) => back <= index).length
      );
    }
  });

  it("asks about every lesson but the last three times at most, the nearest first", () => {
    const [second] = recallFor(LESSONS[1]?.id ?? "");
    expect(second?.lesson).toBe(LESSONS[0]);
    expect(second?.at).toBe(0);
  });

  describe.each(LESSONS.map((lesson) => [lesson.id, lesson] as const))(
    "lesson %s",
    (_id, lesson) => {
      it("passes every content rule", () => {
        expect(lessonProblems(lesson, FACTS)).toEqual([]);
      });

      it("is listed in its module under its own id and title", () => {
        const listed = MODULES.find(
          (module) => module.id === lesson.module
        )?.lessons.find((entry) => entry.id === lesson.id);
        expect(listed?.title).toBe(lesson.title);
      });

      it("draws the first frame of every step as before", () => {
        const view = {
          extent: extentOf(lesson.steps.map((step) => step.scene)),
          projection: "flat",
          theme: lightTheme,
        } as const;
        for (const step of lesson.steps) {
          expect(toSvg(still(step.scene), view)).toMatchSnapshot(step.id);
        }
      });
    }
  );
});

describe("the course as one file", () => {
  const text = courseMarkdown();

  it("holds every lesson under its number, and every step", () => {
    for (const [index, lesson] of LESSONS.entries()) {
      expect(text).toContain(`### ${index + 1}. ${lesson.title}\n`);
      for (const step of lesson.steps) {
        expect(text).toContain(`. ${step.label}\n`);
      }
    }
  });

  it("shows each fact as its value, with one source line for each fact used", () => {
    expect(text).not.toContain("{{fact:");
    const notes = new Set(
      [...text.matchAll(/(?<!^)\[\^(?<id>[a-z0-9.-]+)\]/gmu)].map(
        (match) => match.groups?.id
      )
    );
    const lines = [...text.matchAll(/^\[\^(?<id>[a-z0-9.-]+)\]: /gmu)].map(
      (match) => match.groups?.id
    );
    expect(new Set(lines)).toEqual(notes);
    expect(lines.length).toBe(notes.size);
  });

  it("gives the same text each time", () => {
    expect(courseMarkdown()).toBe(text);
  });
});
