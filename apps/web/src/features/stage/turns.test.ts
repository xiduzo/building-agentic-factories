import { scene } from "@factories/scene/build";
import {
  agent,
  check,
  flow,
  harness,
  hop,
  link,
  model,
  packet,
  tool,
} from "@factories/scene/kit";
import { describe, expect, it } from "vitest";
import { turnsOf, verdictsOf, visitsOf } from "./turns.ts";

const parts = [
  harness("harness", { at: [0, 0] }),
  model("model", { at: [1, 0] }),
  tool("tool", { at: [0, 1] }),
  link("call", "harness", "model"),
  link("reply", "model", "harness"),
  link("run", "harness", "tool"),
  link("result", "tool", "harness"),
];

describe("the turns of a flow", () => {
  it("gives each link one turn, in the order of the links, without a flow", () => {
    const turns = turnsOf(scene(...parts));
    expect(turns.size).toBe(4);
    expect(turns.byLink.get("run")).toEqual([{ at: 2, label: "" }]);
  });

  it("gives a link a turn for each message of a flow", () => {
    const turns = turnsOf(
      scene(
        ...parts,
        flow(
          hop("call"),
          hop("reply", "request"),
          hop("run"),
          hop("result"),
          hop("call", "result"),
          hop("reply", "answer")
        )
      )
    );
    expect(turns.size).toBe(6);
    expect(turns.byLink.get("call")).toEqual([
      { at: 0, label: "" },
      { at: 4, label: "result" },
    ]);
    expect(turns.byLink.get("reply")).toEqual([
      { at: 1, label: "request" },
      { at: 5, label: "answer" },
    ]);
  });

  it("gives a dashed link no turn, also when the flow names it", () => {
    const turns = turnsOf(
      scene(
        ...parts.filter((part) => part.id !== "run"),
        link("run", "harness", "tool", { dashed: true }),
        flow(hop("call"), hop("run"), hop("reply"))
      )
    );
    expect(turns.size).toBe(2);
    expect(turns.byLink.get("run")).toBeUndefined();
    expect(turns.byLink.get("reply")).toEqual([{ at: 1, label: "" }]);
  });
});

describe("the touches of a part", () => {
  it("are the turns that bring work to it or that it sends, in order", () => {
    const visits = visitsOf(scene(...parts));
    expect(visits.get("harness")).toEqual([
      { arrives: false, at: 0, red: false },
      { arrives: true, at: 1, red: false },
      { arrives: false, at: 2, red: false },
      { arrives: true, at: 3, red: false },
    ]);
    expect(visits.get("model")).toEqual([
      { arrives: true, at: 0, red: false },
      { arrives: false, at: 1, red: false },
    ]);
    expect(visits.get("tool")).toEqual([
      { arrives: true, at: 2, red: false },
      { arrives: false, at: 3, red: false },
    ]);
  });

  it("follow the order of a flow, not of the links", () => {
    const visits = visitsOf(
      scene(...parts, flow(hop("run"), hop("result"), hop("call")))
    );
    expect(visits.get("tool")?.[0]).toEqual({
      arrives: true,
      at: 0,
      red: false,
    });
    expect(visits.get("model")).toEqual([{ arrives: true, at: 2, red: false }]);
  });

  it("mark the touches of a red message, so a part turns red there", () => {
    const visits = visitsOf(
      scene(...parts, flow(hop("call"), hop("reply", "no", "red")))
    );
    expect(visits.get("harness")).toEqual([
      { arrives: false, at: 0, red: false },
      { arrives: true, at: 1, red: true },
    ]);
  });

  it("leave out a part that only a dashed link joins", () => {
    const visits = visitsOf(
      scene(
        harness("harness", { at: [0, 0] }),
        tool("tool", { at: [0, 1] }),
        link("may", "harness", "tool", { dashed: true })
      )
    );
    expect(visits.size).toBe(0);
  });
});

describe("the verdicts of a flow", () => {
  const checked = [
    agent("agent", { at: [0, 0] }),
    check("rule", { at: [1, 0] }),
    link("stop", "agent", "rule"),
    link("outcome", "rule", "agent"),
  ];

  it("gives a check each outcome it sends, in the order of the flow", () => {
    const verdicts = verdictsOf(
      scene(
        ...checked,
        flow(
          hop("stop"),
          hop("outcome", "not yet", "red"),
          hop("stop"),
          hop("outcome", "done")
        )
      )
    );
    expect([...verdicts]).toEqual([
      [
        "rule",
        [
          { at: 1, red: true },
          { at: 3, red: false },
        ],
      ],
    ]);
  });

  it("reads the red packet on a link that has one turn", () => {
    const verdicts = verdictsOf(
      scene(...checked, packet("back", "outcome", { tone: "red" }))
    );
    expect([...verdicts]).toEqual([["rule", [{ at: 1, red: true }]]]);
  });

  it("does not read the red packet on a link that has more turns", () => {
    const verdicts = verdictsOf(
      scene(
        ...checked,
        packet("back", "outcome", { tone: "red" }),
        flow(hop("stop"), hop("outcome"), hop("stop"), hop("outcome", "done"))
      )
    );
    expect(verdicts.size).toBe(0);
  });

  it("leaves out a check that passes, and a part that is no check", () => {
    const verdicts = verdictsOf(
      scene(
        ...checked,
        flow(hop("stop", "broken", "red"), hop("outcome", "done"))
      )
    );
    expect(verdicts.size).toBe(0);
  });
});
