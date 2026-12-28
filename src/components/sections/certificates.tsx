import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { buttonLinkClass } from "@/components/button-link";
import { CertificateSlider } from "@/components/certificates/certificate-slider";
import { Reveal } from "@/components/reveal";
import { Accent, Section, Words, plainText } from "@/components/section";
import { certificateGroups, certificates, sectionIndex } from "@/content/site";

const title = (
  <>
    Certificates I’ve earned <Accent>so far</Accent>.
  </>
);

/** ["OffSec", "CompTIA", "Cisco"] → "OffSec, CompTIA and Cisco" */
function listJoin(items: readonly string[]): string {
  if (items.length <= 1) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

/** A short preview: a self-advancing deck of every certificate, linking to the full gallery. */
export function Certificates() {
  const companies = certificateGroups.map((group) => group.company);

  return (
    <Section id="certificates">
      <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-8">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="flex items-baseline gap-3 font-mono text-sm">
              <span className="text-accent-text">0x{sectionIndex.certificates}</span>
              <span className="text-muted">Certificates</span>
            </p>
          </Reveal>

          <Reveal
            as="h2"
            words
            aria-label={plainText(title)}
            className="mt-6 text-4xl leading-tight font-medium text-balance sm:text-5xl"
          >
            <Words node={title} />
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted text-pretty">
              {certificates.length} certificates from {companies.length} issuers — {listJoin(companies)}.
              Each one is a course or path I finished while learning security.
            </p>
          </Reveal>

          <Reveal delay={240} as="ul" className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
            {certificateGroups.map((group) => (
              <li key={group.company} className="font-mono text-xs text-muted">
                {group.company} <span className="text-ink">{group.items.length}</span>
              </li>
            ))}
          </Reveal>

          <Reveal delay={320} className="mt-10">
            <Link href="/certificates" className={buttonLinkClass()}>
              View all certificates <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <Reveal className="lg:col-span-6">
          <Link href="/certificates" aria-label="View all certificates" className="block">
            <CertificateSlider
              mode="mini"
              autoPlay
              certificates={certificates}
              label="Certificate preview"
            />
            <span className="mt-5 flex items-center justify-between gap-4 font-mono text-xs text-muted">
              <span className="tabular-nums">
                {certificates.length} certificates · {companies.length} issuers
              </span>
              <span className="u-link inline-flex items-center gap-1">
                Open the gallery <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </span>
            </span>
          </Link>
        </Reveal>
      </div>
    </Section>
  );
}
