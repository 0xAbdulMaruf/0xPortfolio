import {
  Children,
  Fragment,
  isValidElement,
  type CSSProperties,
  type ReactNode,
} from "react";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { cn } from "@/lib/utils";

/** Serif-italic emphasis used inside headings. */
export function Accent({ children }: { children: ReactNode }) {
  return <em className="font-serif text-[1.08em] font-normal italic">{children}</em>;
}

/* ------------------------------------------------------------------ */
/* Word-by-word headings                                               */
/* ------------------------------------------------------------------ */

type Word = { text: string; accent: boolean };

/** Flattens a heading (plain text plus <Accent> words) into a list of words. */
export function splitWords(node: ReactNode): Word[] {
  const chars: { ch: string; accent: boolean }[] = [];

  const walk = (child: ReactNode, accent: boolean) => {
    Children.forEach(child, (el) => {
      if (el == null || typeof el === "boolean") return;
      if (typeof el === "string" || typeof el === "number") {
        for (const ch of String(el)) chars.push({ ch, accent });
        return;
      }
      if (isValidElement<{ children?: ReactNode }>(el)) {
        walk(el.props.children, accent || el.type === Accent);
      }
    });
  };
  walk(node, false);

  const words: Word[] = [];
  let current: Word | null = null;
  for (const { ch, accent } of chars) {
    if (/\s/.test(ch)) {
      current = null;
      continue;
    }
    if (!current) {
      current = { text: "", accent };
      words.push(current);
    }
    current.text += ch;
  }
  return words;
}

/** The heading as plain text, for `aria-label`. */
export function plainText(node: ReactNode): string {
  return splitWords(node)
    .map((word) => word.text)
    .join(" ");
}

/** Renders a heading as `.word` spans so `Reveal words` can stagger them. */
export function Words({ node }: { node: ReactNode }) {
  return (
    <>
      {splitWords(node).map((word, i) => (
        <Fragment key={`${i}-${word.text}`}>
          <span aria-hidden="true" className="word" style={{ "--i": i } as CSSProperties}>
            {word.accent ? <Accent>{word.text}</Accent> : word.text}
          </span>{" "}
        </Fragment>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Layout                                                              */
/* ------------------------------------------------------------------ */

type SectionProps = { id: string; className?: string; children: ReactNode };

/** Full-width band with a hairline on top; content sits in the shared container. */
export function Section({ id, className, children }: SectionProps) {
  return (
    <section id={id} className={cn("border-t border-line py-24 sm:py-32", className)}>
      <Container>{children}</Container>
    </section>
  );
}

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
};

/** Monospace index + eyebrow on the left, the title (and optional lead) on the right. */
export function SectionHeading({ index, eyebrow, title, lead }: SectionHeadingProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
      <Reveal className="lg:col-span-4">
        <p className="flex items-baseline gap-3 font-mono text-sm">
          <span className="text-accent-text">0x{index}</span>
          <span className="text-muted">{eyebrow}</span>
        </p>
      </Reveal>
      <div className="lg:col-span-8">
        <Reveal
          as="h2"
          words
          aria-label={plainText(title)}
          className="text-4xl leading-tight font-medium text-balance sm:text-5xl"
        >
          <Words node={title} />
        </Reveal>
        {lead ? (
          <Reveal delay={140} className="mt-5 max-w-2xl">
            <p className="text-lg leading-relaxed text-muted text-pretty">{lead}</p>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
}
