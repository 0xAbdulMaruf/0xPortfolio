"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type ParallaxProps = {
  children: ReactNode;
  className?: string;
  /** Maximum drift as a fraction of the element's height. */
  strength?: number;
};

/**
 * Lets a photo drift slightly slower than the page as it scrolls past.
 * Desktop pointers only; the layer is overscaled by 2×strength so its edges
 * never show. Transform-only, and skipped entirely for reduced motion.
 */
export function Parallax({ children, className, strength = 0.08 }: ParallaxProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const layerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const frame = frameRef.current;
    const layer = layerRef.current;
    if (!frame || !layer) return;

    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !finePointer.matches) {
      return;
    }

    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = frame.getBoundingClientRect();
      // 0 when entering from the bottom, 0.5 when centred, 1 when leaving at the top.
      const progress = (window.innerHeight - rect.top) / (window.innerHeight + rect.height);
      const drift = (0.5 - progress) * 2 * strength * rect.height;
      layer.style.transform = `translate3d(0, ${drift.toFixed(1)}px, 0) scale(${1 + strength * 2})`;
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [strength]);

  return (
    <div ref={frameRef} className={cn("overflow-hidden", className)}>
      <div ref={layerRef} className="h-full w-full">
        {children}
      </div>
    </div>
  );
}
