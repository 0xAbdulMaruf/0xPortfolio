"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Gates the hero's entrance on the web fonts so the headline reveals in its
 * final face. Never waits longer than a few hundred ms, and does nothing
 * (beyond un-hiding) for reduced-motion users.
 */
export function HeroReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => el.classList.add("is-visible");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      show();
      return;
    }

    let timer: number | undefined;
    const timeout = new Promise<void>((resolve) => {
      timer = window.setTimeout(resolve, 400);
    });

    Promise.race([document.fonts?.ready ?? Promise.resolve(), timeout]).then(() => {
      window.clearTimeout(timer);
      show();
    });

    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div ref={ref} data-hero="">
      {children}
    </div>
  );
}
