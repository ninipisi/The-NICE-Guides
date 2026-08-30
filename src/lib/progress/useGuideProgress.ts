"use client";

import { useCallback, useEffect, useState } from "react";

const STORAGE_KEY = "ggh-guide-progress";
const SCHEMA_VERSION = 1;

interface ProgressStateV1 {
  version: 1;
  guides: Record<string, string[]>;
}

function isProgressStateV1(value: unknown): value is ProgressStateV1 {
  if (!value || typeof value !== "object") return false;
  const candidate = value as Record<string, unknown>;
  return candidate.version === SCHEMA_VERSION && typeof candidate.guides === "object";
}

function readState(): ProgressStateV1 {
  if (typeof window === "undefined") return { version: SCHEMA_VERSION, guides: {} };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { version: SCHEMA_VERSION, guides: {} };
    const parsed: unknown = JSON.parse(raw);
    if (isProgressStateV1(parsed)) return parsed;
    // Unknown/older schema: start fresh rather than risk corrupt data.
    return { version: SCHEMA_VERSION, guides: {} };
  } catch {
    return { version: SCHEMA_VERSION, guides: {} };
  }
}

function writeState(state: ProgressStateV1) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // localStorage may be unavailable (private mode, quota exceeded, etc.).
    // Progress simply won't persist in that case.
  }
}

/** Reads the completion ratio for a guide without subscribing to changes - used for filter chips. */
export function readGuideCompletion(guideSlug: string, totalSteps: number): number {
  if (totalSteps === 0) return 0;
  const state = readState();
  const completed = state.guides[guideSlug]?.length ?? 0;
  return Math.min(1, completed / totalSteps);
}

export function useGuideProgress(guideSlug: string, totalSteps: number) {
  const [hydrated, setHydrated] = useState(false);
  const [completedKeys, setCompletedKeys] = useState<Set<string>>(new Set());

  useEffect(() => {
    const state = readState();
    // localStorage isn't available during SSR, so the real value can only be
    // read client-side after mount - this is the standard hydration-safe
    // pattern (same approach libraries like next-themes use).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setCompletedKeys(new Set(state.guides[guideSlug] ?? []));
    setHydrated(true);
  }, [guideSlug]);

  const persist = useCallback(
    (next: Set<string>) => {
      const state = readState();
      state.guides[guideSlug] = Array.from(next);
      writeState(state);
    },
    [guideSlug],
  );

  const toggleStep = useCallback(
    (key: string) => {
      setCompletedKeys((current) => {
        const next = new Set(current);
        if (next.has(key)) next.delete(key);
        else next.add(key);
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const resetProgress = useCallback(() => {
    setCompletedKeys(new Set());
    persist(new Set());
  }, [persist]);

  const completedCount = completedKeys.size;
  const percent = totalSteps === 0 ? 0 : Math.round((completedCount / totalSteps) * 100);

  return {
    hydrated,
    completedKeys,
    isCompleted: (key: string) => completedKeys.has(key),
    toggleStep,
    resetProgress,
    completedCount,
    totalSteps,
    percent,
  };
}
