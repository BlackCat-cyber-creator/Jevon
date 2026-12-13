import { describe, it, expect } from "vitest";
import { getModelPath, isConstrainedDevice } from "./deviceTier";

describe("deviceTier", () => {
  it("returns false for modern desktop and mobile hardware", () => {
    expect(
      isConstrainedDevice({
        hardwareConcurrency: 8,
        deviceMemory: 8,
        connection: { saveData: false, effectiveType: "4g" },
      } as unknown as Navigator)
    ).toBe(false);
  });

  it("returns true when saveData or 2g network is active", () => {
    expect(
      isConstrainedDevice({
        hardwareConcurrency: 8,
        deviceMemory: 8,
        connection: { saveData: true, effectiveType: "4g" },
      } as unknown as Navigator)
    ).toBe(true);

    expect(
      isConstrainedDevice({
        hardwareConcurrency: 8,
        deviceMemory: 8,
        connection: { saveData: false, effectiveType: "2g" },
      } as unknown as Navigator)
    ).toBe(true);
  });

  it("returns true for low memory or low core count", () => {
    expect(
      isConstrainedDevice({
        hardwareConcurrency: 2,
        deviceMemory: 4,
      } as unknown as Navigator)
    ).toBe(true);

    expect(
      isConstrainedDevice({
        hardwareConcurrency: 4,
        deviceMemory: 2,
      } as unknown as Navigator)
    ).toBe(true);
  });

  it("resolves desktop and mobile model paths", () => {
    expect(getModelPath("ship", false)).toBe("/models/ship-desktop.glb");
    expect(getModelPath("ship", true)).toBe("/models/ship-mobile.glb");
    expect(getModelPath("map", false)).toBe("/models/map-desktop.glb");
    expect(getModelPath("map", true)).toBe("/models/map-mobile.glb");
  });
});
