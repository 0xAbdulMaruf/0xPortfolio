"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type TouchEvent,
} from "react";
import { CertificateCard } from "@/components/certificates/certificate-card";
import type { Certificate } from "@/content/site";
import { cn } from "@/lib/utils";

type CertificateSliderProps = {
  certificates: readonly Certificate[];
  /** `mini` is the small, control-free deck used as the preview on the home page. */
  mode?: "full" | "mini";
  /** Advance every few seconds. Pauses when off-screen, hovered or focused; off for reduced motion. */
  autoPlay?: boolean;
  /** Called when the front card is clicked. Side cards just slide to the front. */
  onOpen?: (certificate: Certificate) => void;
  label: string;
  className?: string;
};

const wrap = (value: number, count: number) => ((value % count) + count) % count;

/** Signed distance from the active slide, taking the short way round. */
function offsetFromActive(i: number, active: number, count: number): number {
  const forward = wrap(i - active, count);
  return forward > count / 2 ? forward - count : forward;
}

const slide = (offset: number, spread: number) =>
  ({
    "--tx": `${offset * spread}%`,
    "--scale": String(1 - Math.abs(offset) * 0.08),
  }) as CSSProperties;

const control =
  "inline-flex size-11 items-center justify-center rounded-full border border-line-strong transition-colors duration-200 hover:border-ink hover:bg-surface active:scale-95";

/**
 * Coverflow slider: the front card sits centred, its neighbours peek in from
 * the sides at a smaller scale. Slides move with transform and opacity only.
 */
export function CertificateSlider({
  certificates,
  mode = "full",
  autoPlay = false,
  onOpen,
  label,
  className,
}: CertificateSliderProps) {
  const mini = mode === "mini";
  const count = certificates.length;
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(!autoPlay);
  const stageRef = useRef<HTMLDivElement>(null);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  const go = useCallback((next: number) => setIndex(wrap(next, count)), [count]);

  // Autoplay only while the deck is actually on screen.
  useEffect(() => {
    const stage = stageRef.current;
    if (!autoPlay || !stage || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), {
      threshold: 0.5,
    });
    observer.observe(stage);
    return () => observer.disconnect();
  }, [autoPlay]);

  useEffect(() => {
    if (!autoPlay || !inView || paused || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setIndex((i) => wrap(i + 1, count)), 3200);
    return () => window.clearInterval(timer);
  }, [autoPlay, inView, paused, count]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (count < 2) return;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      go(index - 1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      go(index + 1);
    }
  };

  const onTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    touchStart.current = { x: event.touches[0].clientX, y: event.touches[0].clientY };
  };

  const onTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start || count < 2) return;
    const end = event.changedTouches[0];
    const dx = end.clientX - start.x;
    const dy = end.clientY - start.y;
    // Only a clearly horizontal swipe counts, so vertical scrolling is left alone.
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) go(index + (dx < 0 ? 1 : -1));
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      onKeyDown={onKeyDown}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
      className={cn("relative overflow-hidden", className)}
    >
      <div
        ref={stageRef}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className={cn("relative mx-auto w-full", mini ? "h-48 sm:h-60" : "h-80 sm:h-96 lg:h-[440px]")}
      >
        {certificates.map((certificate, i) => {
          const offset = offsetFromActive(i, index, count);
          const active = offset === 0;
          return (
            <div
              key={certificate.id}
              aria-hidden={!active}
              style={slide(offset, mini ? 40 : 46)}
              className={cn(
                "absolute inset-y-0 left-1/2 transition-[translate,scale,opacity] duration-500 ease-out motion-reduce:transition-none",
                mini ? "w-[min(84%,340px)]" : "w-[min(92%,720px)]",
                "translate-x-[calc(-50%_+_var(--tx))] scale-(--scale)",
                active ? "z-20 opacity-100" : Math.abs(offset) === 1 ? "z-10 opacity-60" : "z-0 opacity-0",
              )}
            >
              <CertificateCard certificate={certificate} size={mini ? "mini" : "full"} />
              {!mini && onOpen ? (
                <button
                  type="button"
                  tabIndex={active ? 0 : -1}
                  onClick={() => (active ? onOpen(certificate) : go(i))}
                  aria-label={active ? `Open details for ${certificate.title}` : `Show ${certificate.title}`}
                  className="absolute inset-0 z-10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
                />
              ) : null}
            </div>
          );
        })}
      </div>

      {!mini && count > 1 ? (
        <div className="mt-8 flex items-center justify-center gap-5">
          <button type="button" onClick={() => go(index - 1)} aria-label="Previous certificate" className={control}>
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <div className="flex items-center gap-2">
            {certificates.map((certificate, i) => (
              <button
                key={certificate.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show certificate ${i + 1} of ${count}: ${certificate.title}`}
                aria-current={i === index ? "true" : undefined}
                className={cn(
                  "h-1.5 w-6 rounded-full transition-[scale,background-color] duration-200 motion-reduce:transition-none",
                  i === index ? "bg-ink" : "scale-x-[0.25] bg-line-strong hover:bg-muted",
                )}
              />
            ))}
          </div>
          <button type="button" onClick={() => go(index + 1)} aria-label="Next certificate" className={control}>
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      ) : null}
    </div>
  );
}
