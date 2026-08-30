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
import { createPortal } from "react-dom";
import { CheckCircle2, AlertTriangle, X } from "lucide-react";
import { cn } from "@/lib/utils";

type ToastVariant = "success" | "error";

interface ToastItem {
  id: number;
  message: string;
  variant: ToastVariant;
}

interface ToastContextValue {
  showToast: (message: string, variant?: ToastVariant) => void;
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used within ToastProvider");
  return ctx;
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const idRef = useRef(0);
  // `document` exists on the client during the initial hydration render too,
  // so checking `typeof document` directly would mismatch the server render.
  // Mounting the portal only after an effect keeps both passes in sync.
  const [mounted, setMounted] = useState(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect -- intentional mount flag, see comment above
  useEffect(() => setMounted(true), []);

  const dismiss = useCallback((id: number) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback(
    (message: string, variant: ToastVariant = "success") => {
      const id = ++idRef.current;
      setToasts((current) => [...current, { id, message, variant }]);
      window.setTimeout(() => dismiss(id), 5000);
    },
    [dismiss],
  );

  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      {mounted
        ? createPortal(
            <div
              className="pointer-events-none fixed inset-x-0 bottom-4 z-[100] flex flex-col items-center gap-2 px-4"
              aria-live="polite"
              aria-atomic="true"
            >
              {toasts.map((toast) => (
                <div
                  key={toast.id}
                  role="status"
                  className={cn(
                    "pointer-events-auto flex w-full max-w-sm items-center gap-2 rounded-[var(--radius-md)] border px-4 py-3 text-sm shadow-[var(--shadow-md)]",
                    toast.variant === "success"
                      ? "border-success bg-success-soft text-fg"
                      : "border-danger bg-danger-soft text-fg",
                  )}
                >
                  {toast.variant === "success" ? (
                    <CheckCircle2 aria-hidden="true" className="h-5 w-5 shrink-0" />
                  ) : (
                    <AlertTriangle aria-hidden="true" className="h-5 w-5 shrink-0" />
                  )}
                  <span className="flex-1">{toast.message}</span>
                  <button
                    type="button"
                    onClick={() => dismiss(toast.id)}
                    aria-label="Close"
                    className="shrink-0 rounded-[var(--radius-sm)] p-1 hover:bg-black/5"
                  >
                    <X aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>,
            document.body,
          )
        : null}
    </ToastContext.Provider>
  );
}
