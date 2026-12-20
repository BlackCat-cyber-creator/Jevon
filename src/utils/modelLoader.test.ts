import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { getModelProgress, setModelProgress, useModelProgress } from "./modelLoader";

describe("modelLoader progress", () => {
  it("notifies only on increasing progress and skips duplicate 100 updates", () => {
    const url = "/models/test-progress.glb";
    const renderSpy = vi.fn();

    const { result } = renderHook(() => {
      const progress = useModelProgress(url);
      renderSpy(progress);
      return progress;
    });

    expect(result.current).toBe(0);
    expect(renderSpy).toHaveBeenCalledTimes(1);

    act(() => {
      setModelProgress(url, 45);
    });
    expect(getModelProgress(url)).toBe(45);
    expect(renderSpy).toHaveBeenCalledTimes(2);

    act(() => {
      setModelProgress(url, 100);
    });
    expect(result.current).toBe(100);
    expect(renderSpy).toHaveBeenCalledTimes(3);

    // Duplicate 100% update must be a no-op
    act(() => {
      setModelProgress(url, 100);
    });
    expect(renderSpy).toHaveBeenCalledTimes(3);
  });
});
