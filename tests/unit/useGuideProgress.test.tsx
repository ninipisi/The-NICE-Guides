import { describe, expect, it, beforeEach } from "vitest";
import { renderHook, waitFor, act } from "@testing-library/react";
import { useGuideProgress, readGuideCompletion } from "@/lib/progress/useGuideProgress";

describe("useGuideProgress", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("starts empty and becomes hydrated after mount", async () => {
    const { result } = renderHook(() => useGuideProgress("guide-a", 4));
    await waitFor(() => expect(result.current.hydrated).toBe(true));
    expect(result.current.completedCount).toBe(0);
    expect(result.current.percent).toBe(0);
  });

  it("toggling a step persists across a fresh hook instance (simulated reload)", async () => {
    const { result, unmount } = renderHook(() => useGuideProgress("guide-a", 2));
    await waitFor(() => expect(result.current.hydrated).toBe(true));

    act(() => result.current.toggleStep("c1:s1"));
    expect(result.current.isCompleted("c1:s1")).toBe(true);
    expect(result.current.percent).toBe(50);

    unmount();

    const { result: reloaded } = renderHook(() => useGuideProgress("guide-a", 2));
    await waitFor(() => expect(reloaded.current.hydrated).toBe(true));
    expect(reloaded.current.isCompleted("c1:s1")).toBe(true);
    expect(reloaded.current.completedCount).toBe(1);
  });

  it("keeps progress for different guides separate", async () => {
    const { result: guideA } = renderHook(() => useGuideProgress("guide-a", 2));
    const { result: guideB } = renderHook(() => useGuideProgress("guide-b", 2));
    await waitFor(() => expect(guideA.current.hydrated).toBe(true));
    await waitFor(() => expect(guideB.current.hydrated).toBe(true));

    act(() => guideA.current.toggleStep("c1:s1"));

    expect(guideA.current.completedCount).toBe(1);
    expect(guideB.current.completedCount).toBe(0);
  });

  it("resetProgress clears all completed steps", async () => {
    const { result } = renderHook(() => useGuideProgress("guide-reset", 2));
    await waitFor(() => expect(result.current.hydrated).toBe(true));

    act(() => result.current.toggleStep("c1:s1"));
    expect(result.current.completedCount).toBe(1);

    act(() => result.current.resetProgress());
    expect(result.current.completedCount).toBe(0);
    expect(readGuideCompletion("guide-reset", 2)).toBe(0);
  });
});
