import { Reveal } from "@/components/reveal";
import { Accent, Section, SectionHeading } from "@/components/section";
import { sectionIndex, stack } from "@/content/site";

export function Stack() {
  return (
    <Section id="stack">
      <SectionHeading
        index={sectionIndex.stack}
        eyebrow="Stack"
        title={
          <>
            Tools I’m <Accent>learning with</Accent>.
          </>
        }
        lead="What I practise with: security tooling, the languages I script in, and the platforms I run it all on."
      />

      <div className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
        {stack.map((group, i) => (
          <Reveal key={group.label} delay={(i % 4) * 80}>
            <h3 className="font-mono text-sm text-muted">{group.label}</h3>
            <ul className="mt-4 border-t border-line">
              {group.items.map((item) => (
                <li key={item} className="border-b border-line py-3">
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
