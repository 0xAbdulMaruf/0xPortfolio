import { ArrowDown, Mail } from "lucide-react";
import { Fragment, type CSSProperties } from "react";
import { ButtonLink } from "@/components/button-link";
import { Container } from "@/components/container";
import { HeroReveal } from "@/components/hero-reveal";
import { socialIcons } from "@/components/icons";
import { Parallax } from "@/components/parallax";
import { Reveal } from "@/components/reveal";
import { Accent } from "@/components/section";
import { hero, mailto, site, socials } from "@/content/site";

const stagger = (ms: number) => ({ "--stagger": `${ms}ms` }) as CSSProperties;
const index = (i: number) => ({ "--i": i }) as CSSProperties;

const textLink =
  "u-link inline-flex items-center gap-2 text-sm text-ink-soft transition-colors duration-200 hover:text-ink";

export function Hero() {
  return (
    <section id="top" className="relative pb-20 pt-32 sm:pb-28 sm:pt-44">
      <Container>
        <div className="grid items-end gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <HeroReveal>
              <p
                data-stagger
                style={stagger(320)}
                className="inline-flex items-center gap-2.5 rounded-full border border-line-strong py-1.5 pr-3.5 pl-3 text-sm"
              >
                <span className="relative flex size-2" aria-hidden="true">
                  <span className="absolute inline-flex size-full rounded-full bg-accent opacity-40" />
                  <span className="relative inline-flex size-2 rounded-full bg-accent" />
                </span>
                {site.availability}
              </p>

              <h1
                aria-label={hero.headlineText}
                data-word-reveal
                className="mt-8 text-5xl leading-none font-medium text-balance sm:text-6xl lg:text-7xl"
              >
                {hero.headline.map((word, i) => (
                  <Fragment key={word.text}>
                    <span aria-hidden="true" className="word" style={index(i)}>
                      {word.accent ? <Accent>{word.text}</Accent> : word.text}
                    </span>{" "}
                  </Fragment>
                ))}
              </h1>

              <p
                data-stagger
                style={stagger(560)}
                className="mt-7 max-w-xl text-lg leading-relaxed text-muted text-pretty sm:text-xl"
              >
                {hero.lede}
              </p>

              <div data-stagger style={stagger(680)} className="mt-10 flex flex-wrap items-center gap-3">
                <ButtonLink href="#work">
                  View my work <ArrowDown className="size-4" aria-hidden="true" />
                </ButtonLink>
                <ButtonLink href={site.resume} download variant="secondary">
                  Download résumé
                </ButtonLink>
              </div>

              <ul
                data-stagger
                style={stagger(800)}
                className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3"
              >
                {socials.map((social) => {
                  const Icon = socialIcons[social.icon];
                  return (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={textLink}
                      >
                        <Icon className="size-4" />
                        {social.label}
                      </a>
                    </li>
                  );
                })}
                <li>
                  <a href={mailto} className={textLink}>
                    <Mail className="size-4" aria-hidden="true" />
                    Email
                  </a>
                </li>
              </ul>
            </HeroReveal>
          </div>

          <div className="lg:col-span-5 lg:pl-6">
            <Reveal>
              {/* Hovering cross-fades to the second frame of the diptych. */}
              <figure className="group/portrait mx-auto w-full max-w-md lg:max-w-none">
                <Parallax strength={0.05}>
                  <div className="relative aspect-square w-full">
                    <picture>
                      <source srcSet="/images/portrait-b.webp" type="image/webp" />
                      <img
                        src="/images/portrait-b.jpg"
                        alt=""
                        width={840}
                        height={840}
                        decoding="async"
                        className="absolute inset-0 size-full object-cover"
                      />
                    </picture>
                    <picture>
                      <source srcSet="/images/portrait.webp" type="image/webp" />
                      <img
                        src="/images/portrait.jpg"
                        alt="Portrait of Abdul Maruf in a white shirt and loosened tie, looking across a city skyline at dusk"
                        width={840}
                        height={840}
                        fetchPriority="high"
                        decoding="async"
                        className="absolute inset-0 size-full object-cover transition-opacity duration-500 ease-out group-hover/portrait:opacity-0"
                      />
                    </picture>
                  </div>
                </Parallax>
                <figcaption className="mt-3 flex items-center justify-between gap-4 font-mono text-xs text-muted">
                  <span>{site.displayName}</span>
                  <span>{site.location}</span>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
