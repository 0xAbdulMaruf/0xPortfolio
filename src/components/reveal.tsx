"use client";

import {
  createElement,
  useEffect,
  useRef,
  type CSSProperties,
  type HTMLAttributes,
  type ReactNode,
} from "react";

type RevealTag =
  | "div"
  | "section"
  | "article"
  | "figure"
  | "header"
  | "footer"
  | "p"
  | "span"
  | "h1"
  | "h2"
  | "h3"
  | "ol"
  | "ul"
  | "li"
  | "dl"
  | "aside";

type RevealProps = HTMLAttributes<HTMLElement> & {
  /** Element to render. */
  as?: RevealTag;
  /** Extra delay in ms before the reveal starts, for staggering siblings. */
  delay?: number;
  /**
   * Reveal word by word instead of as one block. The children must already be
   * split into `.word` spans (see `Words` in section.tsx).
   */
  words?: boolean;
  children: ReactNode;
};

/**
 * Brings its content into place the first time it enters the viewport: as a
 * single fade-and-lift, or word by word with `words`. The hidden state is
 * applied by CSS only under `html.js`, so the content is always visible
 * without JavaScript or with reduced motion.
 */
export function Reveal({ as = "div", delay = 0, words = false, style, className, children, ...rest }: RevealProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const show = () => el.classList.add("is-visible");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      show();
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          show();
          obs.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return createElement(
    as,
    {
      ...rest,
      ref,
      "data-reveal": words ? undefined : "",
      "data-word-reveal": words ? "" : undefined,
      className,
      style: { ...style, "--reveal-delay": `${delay}ms` } as CSSProperties },
    children,
  );
}
