import { ArrowUpRight, Mail } from "lucide-react";
import { ButtonLink } from "@/components/button-link";
import { CopyEmail } from "@/components/copy-email";
import { socialIcons } from "@/components/icons";
import { Reveal } from "@/components/reveal";
import { Accent, Section, Words, plainText } from "@/components/section";
import { contact, mailto, sectionIndex, site, socials } from "@/content/site";

const heading = (
  <>
    Say <Accent>hello</Accent>.
  </>
);

export function Contact() {
  return (
    <Section id="contact" className="sm:pb-36">
      <Reveal>
        <p className="flex items-baseline gap-3 font-mono text-sm">
          <span className="text-accent-text">0x{sectionIndex.contact}</span>
          <span className="text-muted">Contact</span>
        </p>
      </Reveal>

      <Reveal
        as="h2"
        words
        aria-label={plainText(heading)}
        className="mt-8 text-6xl leading-none font-medium text-balance sm:text-8xl"
      >
        <Words node={heading} />
      </Reveal>

      <Reveal delay={200}>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-muted text-pretty">{contact.text}</p>
      </Reveal>

      <Reveal delay={280} className="mt-10 flex flex-wrap items-center gap-3">
        <ButtonLink href={mailto}>
          Email me <ArrowUpRight className="size-4" aria-hidden="true" />
        </ButtonLink>
        <CopyEmail />
        {socials.map((social) => {
          const Icon = socialIcons[social.icon];
          return (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="u-link inline-flex items-center gap-2 px-2 text-sm"
            >
              <Icon className="size-4" />
              {social.label}
            </a>
          );
        })}
      </Reveal>

      <Reveal delay={360} className="mt-10 flex items-center gap-2 font-mono text-xs text-muted">
        <Mail className="size-3.5" aria-hidden="true" />
        <span>
          {site.location} · {site.timeZone}
        </span>
      </Reveal>
    </Section>
  );
}
