import { ArrowUp } from "lucide-react";
import { Container } from "@/components/container";
import { socialIcons } from "@/components/icons";
import { contact, mailto, nav, site, socials } from "@/content/site";

const link = "u-link text-sm text-ink-soft transition-colors duration-200 hover:text-ink";

export function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-5">
            <a href="#top" className="u-link font-mono text-sm font-medium">
              {site.wordmark}
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted text-pretty">
              {contact.footerTagline}
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <h2 className="font-mono text-xs text-muted">Navigate</h2>
            <ul className="mt-4 space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={link}>
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <h2 className="font-mono text-xs text-muted">Elsewhere</h2>
            <ul className="mt-4 space-y-2">
              {socials.map((social) => {
                const Icon = socialIcons[social.icon];
                return (
                  <li key={social.label}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`${link} inline-flex items-center gap-2`}
                    >
                      <Icon className="size-4" />
                      {social.label}
                    </a>
                  </li>
                );
              })}
              <li>
                <a href={mailto} className={link}>
                  Email
                </a>
              </li>
              <li>
                <a href={site.resume} download className={link}>
                  Résumé
                </a>
              </li>
              <li>
                <a href={site.sourceUrl} target="_blank" rel="noopener noreferrer" className={link}>
                  View source
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 font-mono text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.fullName}
          </p>
          <p>{contact.credit}</p>
          <a href="#top" className="u-link inline-flex items-center gap-1.5 self-start sm:self-auto">
            Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
