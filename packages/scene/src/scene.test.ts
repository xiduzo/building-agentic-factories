import { describe, expect, it } from "vitest";
import { alter, check, scene } from "./build.ts";
import { frame, still } from "./frame.ts";
import { app, flow, hop, human, link, model, packet } from "./kit.ts";
import { plan } from "./plan.ts";
import { extentOf, toSvg } from "./svg.ts";
import { lightTheme } from "./theme.ts";

const VIEW_BOX = /viewBox="(?<box>[^"]+)"/u;

const before = scene(
  human("you", { at: [0, 0] }),
  app("app", { at: [1, 0] }),
  link("ask", "you", "app")
);

const after = scene(
  human("you", { at: [0, 1], label: "Learner" }),
  model("model", { at: [2, 0] }),
  link("ask", "you", "model"),
  packet("question", "ask", { at: 0.8 })
);

describe("alter", () => {
  it("puts a part in the place of the part with its id, and adds a new one", () => {
    const changed = alter(before, {
      put: [
        app("app", { at: [1, 0], note: "busy" }),
        packet("question", "ask"),
      ],
    });
    expect(changed.nodes.map((node) => node.note)).toEqual(["", "busy"]);
    expect(changed.packets.map((part) => part.id)).toEqual(["question"]);
    expect(before.nodes[1]?.note).toBe("");
  });

  it("puts a new link before the links that leave the part it points into", () => {
    const chain = scene(
      human("you", { at: [0, 0] }),
      app("app", { at: [1, 0] }),
      model("model", { at: [2, 0] }),
      link("ask", "you", "app"),
      link("call", "app", "model"),
      link("reply", "model", "app")
    );
    const changed = alter(chain, {
      put: [
        human("other", { at: [0, 1] }),
        link("also", "other", "app"),
        link("late", "model", "other"),
      ],
    });
    expect(changed.links.map((part) => part.id)).toEqual([
      "ask",
      "also",
      "call",
      "reply",
      "late",
    ]);
  });

  it("takes out a node with its links and their packets", () => {
    const changed = alter(after, { take: ["model"] });
    expect(changed.nodes.map((node) => node.id)).toEqual(["you"]);
    expect(changed.links).toEqual([]);
    expect(changed.packets).toEqual([]);
    expect(check(changed)).toEqual([]);
  });

  it("keeps the flow, without the messages of a link that goes", () => {
    const looped = scene(
      human("you", { at: [0, 0] }),
      app("app", { at: [1, 0] }),
      model("model", { at: [2, 0] }),
      link("ask", "you", "app"),
      link("call", "app", "model"),
      link("reply", "model", "app"),
      flow(hop("ask"), hop("call"), hop("reply", "request"), hop("call"))
    );
    const changed = alter(looped, { take: ["reply"] });
    expect(changed.flow.map((each) => each.on)).toEqual([
      "ask",
      "call",
      "call",
    ]);
    expect(check(changed)).toEqual([]);
  });

  it("puts a flow in the place of the flow of the scene", () => {
    const looped = scene(
      human("you", { at: [0, 0] }),
      app("app", { at: [1, 0] }),
      link("ask", "you", "app"),
      flow(hop("ask"), hop("ask", "again"))
    );
    const changed = alter(looped, { put: [flow(hop("ask", "once"))] });
    expect(changed.flow).toEqual([{ label: "once", on: "ask" }]);
    expect(check(alter(looped, { put: [flow(hop("gone"))] }))).toEqual([
      'the flow runs on "gone", which is not a link',
    ]);
  });
});

describe("check", () => {
  it("accepts a sound scene", () => {
    expect(check(after)).toEqual([]);
  });

  it("reports a duplicate id, a dangling link and a packet without a link", () => {
    const broken = scene(
      human("you", { at: [0, 0] }),
      human("you", { at: [1, 0] }),
      link("ask", "you", "nobody"),
      packet("question", "missing")
    );
    expect(check(broken)).toEqual([
      'part id "you" is used more than once',
      'link "ask" joins "nobody", which is not a node',
      'packet "question" rides "missing", which is not a link',
    ]);
  });

  it("reports a level and a packet position outside 0..1", () => {
    const broken = scene(
      human("you", { at: [0, 0], level: 2 }),
      human("me", { at: [1, 0] }),
      link("ask", "you", "me"),
      packet("question", "ask", { at: -1 })
    );
    expect(check(broken)).toHaveLength(2);
  });
});

describe("plan", () => {
  it("matches parts by id", () => {
    const transition = plan(before, after);
    expect(
      transition.nodes.map((change) => [
        change.kind,
        change.kind === "leave" ? change.from.id : change.to.id,
      ])
    ).toEqual([
      ["stay", "you"],
      ["enter", "model"],
      ["leave", "app"],
    ]);
    expect(transition.links.map((change) => change.kind)).toEqual(["stay"]);
    expect(transition.packets.map((change) => change.kind)).toEqual(["enter"]);
  });
});

describe("frame", () => {
  const transition = plan(before, after);
  const node = (t: number, id: string) =>
    frame(transition, t).nodes.find((part) => part.id === id);

  it("starts as the first scene and ends as the second", () => {
    expect(node(0, "you")).toMatchObject({ at: { x: 0, y: 0 }, label: "You" });
    expect(node(1, "you")).toMatchObject({
      at: { x: 0, y: 1 },
      label: "Learner",
    });
  });

  it("fades a new part in and an old part out", () => {
    expect(node(0, "model")?.opacity).toBe(0);
    expect(node(1, "model")?.opacity).toBe(1);
    expect(node(0, "app")?.opacity).toBe(1);
    expect(node(1, "app")?.opacity).toBe(0);
  });

  it("moves a staying part halfway at half time", () => {
    expect(node(0.5, "you")?.at).toEqual({ x: 0, y: 0.5 });
  });

  it("lets a new packet travel from the start of its link", () => {
    const at = (t: number) => frame(transition, t).packets[0]?.at;
    expect(at(0)).toBe(0);
    expect(at(1)).toBe(0.8);
  });

  it("clamps time outside 0..1", () => {
    expect(frame(transition, 7)).toEqual(frame(transition, 1));
    expect(frame(transition, -7)).toEqual(frame(transition, 0));
  });

  it("gives a scene at rest full opacity", () => {
    expect(still(after).nodes.every((part) => part.opacity === 1)).toBe(true);
  });
});

describe("toSvg", () => {
  const view = {
    extent: extentOf([before, after]),
    projection: "flat",
    theme: lightTheme,
  } as const;

  it("draws the same string for the same frame", () => {
    expect(toSvg(still(after), view)).toBe(toSvg(still(after), view));
  });

  it("names every part and escapes text", () => {
    const risky = scene(
      human("you", { at: [0, 0], label: '<b>"me"</b> & co' })
    );
    const svg = toSvg(still(risky), view);
    expect(svg).toContain('data-part="you"');
    expect(svg).toContain("&lt;b&gt;&quot;me&quot;&lt;/b&gt; &amp; co");
    expect(svg).not.toContain("<b>");
  });

  it("keeps one view box for every frame of a lesson", () => {
    const boxOf = (svg: string) => svg.match(VIEW_BOX)?.groups?.box;
    expect(boxOf(toSvg(still(before), view))).toBe(
      boxOf(toSvg(still(after), view))
    );
  });

  it("draws in both projections", () => {
    const isometric = toSvg(still(after), { ...view, projection: "isometric" });
    expect(isometric).not.toBe(toSvg(still(after), view));
  });
});
