import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { CertificatesExplorer } from "@/components/certificates/certificates-explorer";
import { Container } from "@/components/container";
import { Reveal } from "@/components/reveal";
import { Accent, Words, plainText } from "@/components/section";
import { certificateGroups, certificates, sectionIndex, site } from "@/content/site";

const title = (
  <>
    Certificates I’ve earned <Accent>so far</Accent>.
  </>
);

export const metadata: Metadata = {
  title: "Certificates",
  description: `Every certificate ${site.displayName} has earned so far — ${certificates.length} from ${certificateGroups.map((group) => group.company).join(", ")} — grouped by issuing company.`,
  alternates: { canonical: "/certificates" },
};

export default function CertificatesPage() {
  return (
    <>
      <Container className="pt-36 pb-10 sm:pt-44">
        <Reveal>
          <Link
            href="/#certificates"
            className="u-link inline-flex items-center gap-2 text-sm text-ink-soft transition-colors duration-200 hover:text-ink"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Back to home
          </Link>
        </Reveal>

        <Reveal className="mt-10">
          <p className="flex items-baseline gap-3 font-mono text-sm">
            <span className="text-accent-text">0x{sectionIndex.certificates}</span>
            <span className="text-muted">Certificates</span>
          </p>
        </Reveal>

        <Reveal
          as="h1"
          words
          aria-label={plainText(title)}
          className="mt-6 text-5xl leading-none font-medium text-balance sm:text-6xl lg:text-7xl"
        >
          <Words node={title} />
        </Reveal>

        <Reveal delay={160}>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
            {certificates.length} certificates from {certificateGroups.length} issuers. Pick a company, then
            flip through its certificates with the arrows, a swipe or your keyboard — and open any card for
            the details.
          </p>
        </Reveal>
      </Container>

      <section aria-label="All certificates" className="border-t border-line py-16 sm:py-20">
        <Container>
          <Reveal>
            <CertificatesExplorer />
          </Reveal>
        </Container>
      </section>
    </>
  );
}
