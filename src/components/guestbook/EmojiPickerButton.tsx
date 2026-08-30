"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import type { EmojiClickData } from "emoji-picker-react";
import { Smile } from "lucide-react";
import { cn } from "@/lib/utils";

const EmojiPicker = dynamic(() => import("emoji-picker-react"), { ssr: false });

interface EmojiPickerButtonProps {
  label: string;
  onSelect: (emoji: string) => void;
}

export function EmojiPickerButton({ label, onSelect }: EmojiPickerButtonProps) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    function handlePointerDown(event: PointerEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false);
    }
    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-label={label}
        title={label}
        className={cn(
          "text-fg-muted hover:bg-bg-muted hover:text-fg flex h-9 w-9 items-center justify-center rounded-[var(--radius-sm)]",
          open && "bg-brand-soft text-brand",
        )}
      >
        <Smile aria-hidden="true" className="h-4 w-4" />
      </button>
      {open ? (
        <div
          role="dialog"
          aria-label={label}
          className="absolute top-full left-0 z-20 mt-1 shadow-[var(--shadow-lg)]"
        >
          <EmojiPicker
            onEmojiClick={(emoji: EmojiClickData) => {
              onSelect(emoji.emoji);
              setOpen(false);
            }}
            width={300}
            height={360}
          />
        </div>
      ) : null}
    </div>
  );
}
