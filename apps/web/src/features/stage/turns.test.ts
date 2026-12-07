import { scene } from "@factories/scene/build";
import { flow, harness, hop, link, model, tool } from "@factories/scene/kit";
import { describe, expect, it } from "vitest";
import { touchesOf, turnsOf } from "./turns.ts";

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

describe("the first touch of a part", () => {
  it("is the first turn that brings work to it or that it sends", () => {
    const touches = touchesOf(scene(...parts));
    expect(touches.get("harness")).toEqual({ arrives: false, at: 0 });
    expect(touches.get("model")).toEqual({ arrives: true, at: 0 });
    expect(touches.get("tool")).toEqual({ arrives: true, at: 2 });
  });

  it("follows the order of a flow, not of the links", () => {
    const touches = touchesOf(
      scene(...parts, flow(hop("run"), hop("result"), hop("call")))
    );
    expect(touches.get("tool")).toEqual({ arrives: true, at: 0 });
    expect(touches.get("model")).toEqual({ arrives: true, at: 2 });
  });

  it("leaves out a part that only a dashed link joins", () => {
    const touches = touchesOf(
      scene(
        harness("harness", { at: [0, 0] }),
        tool("tool", { at: [0, 1] }),
        link("may", "harness", "tool", { dashed: true })
      )
    );
    expect(touches.size).toBe(0);
  });
});
