import { Reveal } from "@/components/reveal";
import { Accent, Section, SectionHeading } from "@/components/section";
import { labs, sectionIndex } from "@/content/site";

export function Labs() {
  return (
    <Section id="labs">
      <SectionHeading
        index={sectionIndex.labs}
        eyebrow="Practice"
        title={
          <>
            Labs I’ve <Accent>learned from</Accent>.
          </>
        }
        lead={labs.lead}
      />

      <div className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2">
        {labs.items.map((lab, i) => (
          <Reveal key={`${lab.platform}-${lab.name}`} delay={(i % 2) * 80} className="border-t border-line pt-6">
            <p className="font-mono text-xs text-accent-text">{lab.platform}</p>
            <h3 className="mt-2 text-xl font-medium">{lab.name}</h3>
            <p className="mt-2 leading-relaxed text-ink-soft text-pretty">{lab.technique}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
