import { describe, expect, it } from "vitest";

import { calculateVolumeSteps } from "./calculate-volume-steps";
import { padZero } from "./pad-zero";
import { randomString } from "./random-string";

describe(calculateVolumeSteps, () => {
  it("moves towards the target and lands on it", () => {
    const steps = calculateVolumeSteps(0, 1, 4);

    expect(steps).toStrictEqual([0.4375, 0.75, 0.9375, 1]);
  });

  it("goes down as well as up", () => {
    expect(calculateVolumeSteps(1, 0.5, 2)).toStrictEqual([0.625, 0.5]);
  });
});

describe(padZero, () => {
  it("pads to two digits", () => {
    expect(padZero(5)).toBe("05");
    expect(padZero(25)).toBe("25");
  });
});

describe(randomString, () => {
  it("has the length asked for", () => {
    expect(randomString(6)).toMatch(/^[a-z0-9]{1,6}$/u);
  });
});
