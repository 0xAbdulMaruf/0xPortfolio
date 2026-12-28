import { Reveal } from "@/components/reveal";
import { Parallax } from "@/components/parallax";
import { about, site } from "@/content/site";

export function PullQuote() {
  return (
    <section aria-label="How I work" className="border-t border-line">
      <div className="grid lg:grid-cols-12">
        <Reveal as="figure" className="photo-reveal lg:col-span-7">
          <Parallax strength={0.1} className="lg:h-full">
            <picture>
              <source srcSet="/images/candid.webp" type="image/webp" />
              <img
                src="/images/candid.jpg"
                alt="Abdul Maruf looking down as he adjusts his tie, with a city skyline at dusk behind him"
                width={1600}
                height={788}
                loading="lazy"
                decoding="async"
                className="aspect-2/1 w-full object-cover lg:aspect-auto lg:h-full"
              />
            </picture>
          </Parallax>
        </Reveal>

        <div className="flex items-center lg:col-span-5">
          <Reveal className="px-6 py-16 sm:px-8 lg:px-14 lg:py-24">
            <blockquote>
              <p className="font-serif text-3xl leading-tight text-balance italic sm:text-4xl">
                “{about.principle}”
              </p>
              <footer className="mt-6 font-mono text-sm text-muted">— {site.displayName}</footer>
            </blockquote>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
