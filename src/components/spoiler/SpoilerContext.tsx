"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

interface SpoilerContextValue {
  isOpen: (id: string) => boolean;
  toggle: (id: string) => void;
  register: (id: string) => () => void;
  showAll: () => void;
  hideAll: () => void;
  allOpen: boolean;
  hasSpoilers: boolean;
}

const SpoilerContext = createContext<SpoilerContextValue | null>(null);

export function useSpoilerContext() {
  const ctx = useContext(SpoilerContext);
  if (!ctx) throw new Error("useSpoilerContext must be used within SpoilerScope");
  return ctx;
}

function storageKey(pathname: string) {
  return `ggh-spoilers:${pathname}`;
}

/** Scopes spoiler open/close state (and "reveal all") to the current page, persisted locally. */
export function SpoilerScope({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [openIds, setOpenIds] = useState<Set<string>>(new Set());
  const registeredIds = useRef<Set<string>>(new Set());
  const [registeredCount, setRegisteredCount] = useState(0);

  useEffect(() => {
    // localStorage is only available client-side, so open spoilers are
    // restored after mount (hydration-safe pattern, see useGuideProgress).
    try {
      const raw = window.localStorage.getItem(storageKey(pathname));
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpenIds(raw ? new Set<string>(JSON.parse(raw)) : new Set());
    } catch {
      setOpenIds(new Set());
    }
    // Reset registrations when navigating to a different page.
    registeredIds.current = new Set();
    setRegisteredCount(0);
  }, [pathname]);

  const persist = useCallback(
    (next: Set<string>) => {
      try {
        window.localStorage.setItem(storageKey(pathname), JSON.stringify(Array.from(next)));
      } catch {
        // Ignore storage errors (private browsing, quota, etc.).
      }
    },
    [pathname],
  );

  const toggle = useCallback(
    (id: string) => {
      setOpenIds((current) => {
        const next = new Set(current);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        persist(next);
        return next;
      });
    },
    [persist],
  );

  const register = useCallback((id: string) => {
    registeredIds.current.add(id);
    setRegisteredCount(registeredIds.current.size);
    return () => {
      registeredIds.current.delete(id);
      setRegisteredCount(registeredIds.current.size);
    };
  }, []);

  const showAll = useCallback(() => {
    const next = new Set(registeredIds.current);
    setOpenIds(next);
    persist(next);
  }, [persist]);

  const hideAll = useCallback(() => {
    setOpenIds(new Set());
    persist(new Set());
  }, [persist]);

  const allOpen = registeredCount > 0 && openIds.size >= registeredCount;

  const value = useMemo(
    () => ({
      isOpen: (id: string) => openIds.has(id),
      toggle,
      register,
      showAll,
      hideAll,
      allOpen,
      hasSpoilers: registeredCount > 0,
    }),
    [openIds, toggle, register, showAll, hideAll, allOpen, registeredCount],
  );

  return <SpoilerContext.Provider value={value}>{children}</SpoilerContext.Provider>;
}
