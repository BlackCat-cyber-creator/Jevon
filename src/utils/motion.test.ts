import { describe, it, expect } from "vitest";
import { textVariant, fadeIn } from "./motion";

describe("motion variants", () => {
  it("textVariant returns expected animation config", () => {
    expect(textVariant()).toEqual({
      hidden: { y: -12, opacity: 0 },
      show: {
        y: 0,
        opacity: 1,
        transition: { type: "tween", duration: 0.5, ease: "easeOut" },
      },
    });
  });

  it("fadeIn computes directional offsets and transition", () => {
    expect(fadeIn("up", "spring", 0.2, 0.7)).toEqual({
      hidden: { x: 0, y: 16, opacity: 0 },
      show: {
        x: 0,
        y: 0,
        opacity: 1,
        transition: { type: "spring", delay: 0.2, duration: 0.7, ease: "easeOut" },
      },
    });

    expect(fadeIn("left", "tween", 0, 0.5).hidden).toEqual({
      x: 16,
      y: 0,
      opacity: 0,
    });
  });
});
