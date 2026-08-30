"use client";

import { useEffect, useId, useRef } from "react";
import Script from "next/script";

const SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: { sitekey: string; callback: (token: string) => void },
      ) => void;
    };
  }
}

interface TurnstileProps {
  onVerify: (token: string) => void;
}

/** Renders nothing unless NEXT_PUBLIC_TURNSTILE_SITE_KEY is configured - the site must work without it. */
export function Turnstile({ onVerify }: TurnstileProps) {
  const containerId = useId().replace(/:/g, "");
  const rendered = useRef(false);

  useEffect(() => {
    if (!SITE_KEY || rendered.current) return;
    const container = document.getElementById(containerId);
    if (container && window.turnstile) {
      window.turnstile.render(container, { sitekey: SITE_KEY, callback: onVerify });
      rendered.current = true;
    }
  }, [containerId, onVerify]);

  if (!SITE_KEY) return null;

  return (
    <>
      <Script
        src="https://challenges.cloudflare.com/turnstile/v0/api.js"
        async
        defer
        onReady={() => {
          const container = document.getElementById(containerId);
          if (container && window.turnstile && !rendered.current) {
            window.turnstile.render(container, { sitekey: SITE_KEY, callback: onVerify });
            rendered.current = true;
          }
        }}
      />
      <div id={containerId} />
    </>
  );
}
