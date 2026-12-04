import { describe, expect, it } from "vitest";
import { admit, SILENT } from "./mixer";

describe("the sound mixer", () => {
  it("lets a sound in when nothing rings", () => {
    expect(admit(SILENT, 0.2, 0.5, 10)).toEqual({ level: 0.2, until: 10.5 });
  });

  it("leaves a quieter sound out while a louder one rings", () => {
    const bell = admit(SILENT, 0.5, 0.7, 10) ?? SILENT;
    expect(admit(bell, 0.1, 0.1, 10.3)).toBeUndefined();
  });

  it("lets the quieter sound in once the louder one ended", () => {
    const bell = admit(SILENT, 0.5, 0.7, 10) ?? SILENT;
    expect(admit(bell, 0.1, 0.1, 10.8)).toEqual({ level: 0.1, until: 10.9 });
  });

  it("lets a louder sound in over a quieter one that still rings", () => {
    const hum = admit(SILENT, 0.1, 0.7, 10) ?? SILENT;
    expect(admit(hum, 0.5, 0.1, 10.2)).toEqual({ level: 0.5, until: 10.7 });
  });

  it("lets a sound of the same level in", () => {
    const tick = admit(SILENT, 0.1, 0.1, 10) ?? SILENT;
    expect(admit(tick, 0.1, 0.1, 10.05)).toBeDefined();
  });
});
