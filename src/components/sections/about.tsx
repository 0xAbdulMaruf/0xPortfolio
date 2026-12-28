import { Reveal } from "@/components/reveal";
import { Accent, Section, SectionHeading } from "@/components/section";
import { about, sectionIndex } from "@/content/site";

export function About() {
  return (
    <Section id="about">
      <SectionHeading
        index={sectionIndex.about}
        eyebrow="About"
        title={
          <>
            A student, learning <Accent>by doing</Accent>.
          </>
        }
      />

      <div className="mt-16 grid gap-10 lg:grid-cols-12 lg:gap-8">
        <Reveal className="lg:col-span-7">
          <div className="space-y-6 text-lg leading-relaxed text-ink-soft text-pretty">
            {about.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </Reveal>

        <Reveal as="aside" delay={100} className="lg:col-span-4 lg:col-start-9">
          <h3 className="font-mono text-sm text-muted">{about.now.heading}</h3>
          <ul className="mt-4 divide-y divide-line border-y border-line">
            {about.now.items.map((item) => (
              <li key={item} className="flex gap-3 py-3 text-ink-soft">
                <span className="font-mono text-accent-text" aria-hidden="true">
                  →
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}
