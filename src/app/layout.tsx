import type { Metadata, Viewport } from "next";
import { Geist_Mono, Instrument_Sans, Instrument_Serif } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { certificates, site, socials } from "@/content/site";

const sans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-instrument-sans",
  display: "swap",
});

const serif = Instrument_Serif({
  weight: "400",
  style: ["normal", "italic"],
  subsets: ["latin"],
  variable: "--font-instrument-serif",
  display: "swap",
});

const mono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  display: "swap",
});

const title = `${site.displayName} — Offensive Security Student`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: title,
    template: `%s · ${site.displayName}`,
  },
  description: site.description,
  keywords: [
    "Abdul Maruf",
    "offensive security",
    "bug hunting",
    "penetration testing",
    "web application security",
    "PEN-200",
    "OffSec",
    "HIT Haldia",
    "West Bengal",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: site.url,
    siteName: site.displayName,
    title,
    description: site.description,
  },
  twitter: {
    card: "summary",
    title,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#fafaf9",
  colorScheme: "light",
};

/** Flags the document as JS-enabled so reveal styles only hide content when they can also show it. */
const jsFlag = "document.documentElement.classList.add('js')";

const personJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.fullName,
  url: site.url,
  email: `mailto:${site.email}`,
  jobTitle: site.role,
  address: { "@type": "PostalAddress", addressRegion: "West Bengal", addressCountry: "IN" },
  affiliation: { "@type": "CollegeOrUniversity", name: site.college },
  sameAs: socials.map((s) => s.href),
  knowsAbout: [
    "Offensive security",
    "Web application security",
    "Penetration testing",
    "Bug hunting",
    "Security automation",
  ],
  hasCredential: certificates.map((certificate) => ({
    "@type": "EducationalOccupationalCredential",
    name: certificate.title,
    credentialCategory: "certification",
  })),
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sans.variable} ${serif.variable} ${mono.variable}`}
    >
      <body>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personJsonLd }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
