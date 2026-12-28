import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { facts } from "@/content/site";
import { cn } from "@/lib/utils";

export function Facts() {
  return (
    <section aria-label="At a glance" className="border-y border-line">
      <Container>
        <Reveal as="dl" className="grid grid-cols-2 lg:grid-cols-4">
          {facts.map((fact, i) => (
            <div
              key={fact.label}
              className={cn(
                "py-6 lg:py-8",
                i % 2 === 0 && "pr-6 lg:pr-0",
                i % 2 === 1 && "border-l border-line pl-6",
                i >= 2 && "border-t border-line lg:border-t-0",
                i > 0 && "lg:border-l lg:pl-8",
              )}
            >
              <dt className="font-mono text-xs text-muted">{fact.label}</dt>
              <dd className="mt-2 text-sm leading-snug text-pretty">{fact.value}</dd>
            </div>
          ))}
        </Reveal>
      </Container>
    </section>
  );
}
