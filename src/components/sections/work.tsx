import { ArrowUpRight } from "lucide-react";
import { ProjectDiagram } from "@/components/project-diagrams";
import { Reveal } from "@/components/reveal";
import { Accent, Section, SectionHeading } from "@/components/section";
import { projects, sectionIndex, site, type Project } from "@/content/site";

const arrow = (
  <ArrowUpRight
    className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    aria-hidden="true"
  />
);

function Tags({ items }: { items: readonly string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-line px-3 py-1 font-mono text-xs text-ink-soft"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function SourceLink({ href }: { href: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="u-link inline-flex items-center gap-1.5 text-sm font-medium"
    >
      View source {arrow}
    </a>
  );
}

function Meta({ project, index }: { project: Project; index: number }) {
  return (
    <p className="flex items-center justify-between gap-4 font-mono text-xs text-muted">
      <span>
        <span className="text-accent-text">0x{index}</span> · {project.role}
      </span>
      <span className="tabular-nums">{project.year}</span>
    </p>
  );
}

function Title({ project }: { project: Project }) {
  return (
    <>
      <h3 className="mt-5 text-2xl font-medium sm:text-3xl">
        <a
          href={project.repo}
          target="_blank"
          rel="noopener noreferrer"
          className="u-link"
        >
          {project.name}
        </a>
      </h3>
      <p className="mt-1.5 font-serif text-lg text-muted italic">{project.kicker}</p>
    </>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal
      as="article"
      delay={index % 2 === 0 ? 100 : 0}
      className="group flex flex-col border border-line bg-surface"
    >
      <div className="border-b border-line bg-paper px-6 pt-6 pb-2 sm:px-8 sm:pt-8 sm:pb-3">
        <div className="mx-auto aspect-2/1 w-full max-w-md">
          <ProjectDiagram kind={project.diagram} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <Meta project={project} index={index} />
        <Title project={project} />
        <p className="mt-5 leading-relaxed text-ink-soft text-pretty">{project.summary}</p>
        <ul className="mt-6 space-y-3">
          {project.highlights.map((highlight) => (
            <li key={highlight} className="flex gap-3 text-sm leading-relaxed text-ink-soft">
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
        <div className="mt-8">
          <Tags items={project.stack} />
        </div>
        <div className="mt-auto pt-8">
          <div className="border-t border-line pt-5">
            <SourceLink href={project.repo} />
          </div>
        </div>
      </div>
    </Reveal>
  );
}

function ProjectRow({ project, index }: { project: Project; index: number }) {
  return (
    <Reveal
      as="article"
      className="group grid gap-6 border border-line bg-surface p-6 sm:p-8 lg:grid-cols-12 lg:items-center lg:gap-8"
    >
      <div className="lg:col-span-3">
        <div className="aspect-2/1">
          <ProjectDiagram kind={project.diagram} compact />
        </div>
      </div>
      <div className="lg:col-span-6">
        <Meta project={project} index={index} />
        <Title project={project} />
        <p className="mt-4 leading-relaxed text-ink-soft text-pretty">{project.summary}</p>
      </div>
      <div className="lg:col-span-3">
        <Tags items={project.stack} />
        <div className="mt-6 border-t border-line pt-5">
          <SourceLink href={project.repo} />
        </div>
      </div>
    </Reveal>
  );
}

export function Work() {
  return (
    <Section id="work" className="border-t-0">
      <SectionHeading
        index={sectionIndex.work}
        eyebrow="Projects"
        title={
          <>
            Projects I’ve built <Accent>while learning</Accent>.
          </>
        }
        lead="An encrypted chat app, a study tool and my Arch Linux setup — three things I built to understand how they work."
      />

      <div className="mt-16 grid gap-6 sm:mt-20 lg:grid-cols-2">
        {projects.slice(0, 2).map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i + 1} />
        ))}
      </div>

      {projects[2] ? (
        <div className="mt-6">
          <ProjectRow project={projects[2]} index={3} />
        </div>
      ) : null}

      <Reveal className="mt-12">
        <a
          href={`${site.githubUrl}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="u-link inline-flex items-center gap-1.5 text-sm font-medium"
        >
          More on GitHub {arrow}
        </a>
      </Reveal>
    </Section>
  );
}
