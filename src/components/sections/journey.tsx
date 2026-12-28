import { Reveal } from "@/components/reveal";
import { Accent, Section, SectionHeading } from "@/components/section";
import { journey, sectionIndex } from "@/content/site";

export function Journey() {
  return (
    <Section id="journey">
      <SectionHeading
        index={sectionIndex.journey}
        eyebrow="Journey"
        title={
          <>
            From PEN-200 to <Accent>WEB-300</Accent>.
          </>
        }
        lead="Certifications, education and the point where studying security turned into practising it."
      />

      <ol className="mt-16 border-t border-line">
        {journey.map((item, i) => (
          <Reveal
            as="li"
            key={`${item.year}-${item.title}`}
            delay={i * 60}
            className="grid gap-2 border-b border-line py-6 sm:grid-cols-12 sm:gap-6"
          >
            <span className="font-mono text-sm text-accent-text tabular-nums sm:col-span-2">
              {item.year}
            </span>
            <h3 className="text-lg leading-snug font-medium text-balance sm:col-span-6">{item.title}</h3>
            <div className="sm:col-span-4">
              <p className="text-sm text-ink-soft">{item.org}</p>
              <p className="mt-1 text-sm leading-relaxed text-muted text-pretty">{item.note}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
