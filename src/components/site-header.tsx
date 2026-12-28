"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { usePathname } from "next/navigation";
import { ArrowDown, ArrowUpRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { ButtonLink, buttonLinkClass } from "@/components/button-link";
import { containerClass } from "@/components/container";
import { socialIcons } from "@/components/icons";
import { mailto, nav, site, socials, type NavItem } from "@/content/site";
import { cn } from "@/lib/utils";

const iconButton =
  "inline-flex size-11 items-center justify-center rounded-full border border-line-strong transition-colors duration-200 hover:border-ink hover:bg-surface active:scale-95";

function Wordmark({ href }: { href: string }) {
  return (
    <a
      href={href}
      className="u-link font-mono text-sm font-medium"
      aria-label={href === "#top" ? `${site.wordmark} — back to top` : `${site.wordmark} — home`}
    >
      {site.wordmark}
    </a>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const homeHref = pathname === "/" ? "#top" : "/";
  const [scrolled, setScrolled] = useState(false);
  /** id of the home-page section under the reader, or "" when above the first one. */
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  // The header gains a background and hairline once the page has scrolled past the sentinel.
  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;
    const observer = new IntersectionObserver(([entry]) => setScrolled(!entry.isIntersecting));
    observer.observe(sentinel);
    return () => observer.disconnect();
  }, []);

  // Scroll spy: the home-page section crossing the middle of the viewport is the active one.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    const ids = nav.filter((item) => !item.page).map((item) => item.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const inBand = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) inBand.add(entry.target.id);
          else inBand.delete(entry.target.id);
        }
        setActive(ids.find((id) => inBand.has(id)) ?? "");
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 },
    );
    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Closing the menu if the viewport grows into the desktop layout keeps focus from being trapped in a hidden dialog.
  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)");
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  /** Links to their own page are current while on that page; anchors follow the scroll position. */
  const isActive = (item: NavItem) => (item.page ? item.href === pathname : item.id === active);
  const activeLabel = nav.find(isActive)?.label;

  return (
    <>
      <div ref={sentinelRef} aria-hidden="true" className="absolute inset-x-0 top-0 h-px" />
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 pt-safe transition-colors duration-200",
          scrolled || open
            ? "border-b border-line bg-paper/85 backdrop-blur-md"
            : "border-b border-transparent",
        )}
      >
        <div className={cn(containerClass, "flex h-16 items-center justify-between gap-6")}>
          <p className="flex items-baseline gap-3 font-mono text-sm">
            <Wordmark href={homeHref} />
            <span
              aria-hidden="true"
              className={cn(
                "hidden text-muted transition-opacity duration-200 lg:inline",
                activeLabel ? "opacity-100" : "opacity-0",
              )}
            >
              / <span className="lowercase">{activeLabel ?? nav[0].label}</span>
            </span>
          </p>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {nav.map((item) => {
                const current = isActive(item);
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      aria-current={current ? (item.page ? "page" : "location") : undefined}
                      className={cn(
                        "u-link inline-flex items-center gap-2 text-sm transition-colors duration-200 hover:text-ink",
                        current ? "text-ink" : "text-ink-soft",
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn(
                          "size-1 rounded-full bg-accent transition-opacity duration-200",
                          current ? "opacity-100" : "opacity-0",
                        )}
                      />
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.resume}
              download
              className={cn(buttonLinkClass({ variant: "secondary", size: "sm" }), "hidden sm:inline-flex")}
            >
              Résumé <ArrowDown className="size-4" aria-hidden="true" />
            </a>
            <a
              href={site.resume}
              download
              aria-label="Download résumé"
              className={cn(iconButton, "sm:hidden")}
            >
              <ArrowDown className="size-4" aria-hidden="true" />
            </a>

            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <button type="button" aria-label="Open menu" className={cn(iconButton, "lg:hidden")}>
                  <Menu className="size-5" aria-hidden="true" />
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/20 data-[state=open]:animate-fade-in lg:hidden" />
                <Dialog.Content className="fixed inset-y-0 right-0 z-50 flex w-full flex-col overflow-y-auto bg-paper pt-safe data-[state=open]:animate-sheet-in lg:hidden">
                  <Dialog.Title className="sr-only">Menu</Dialog.Title>
                  <Dialog.Description className="sr-only">
                    Site navigation and contact links
                  </Dialog.Description>

                  <div className={cn(containerClass, "flex h-16 shrink-0 items-center justify-between")}>
                    <Wordmark href={homeHref} />
                    <Dialog.Close asChild>
                      <button type="button" aria-label="Close menu" className={iconButton}>
                        <X className="size-5" aria-hidden="true" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <nav aria-label="Mobile" className={cn(containerClass, "flex flex-1 flex-col pb-10")}>
                    <ul className="divide-y divide-line border-y border-line">
                      {nav.map((item) => {
                        const current = isActive(item);
                        return (
                          <li key={item.href}>
                            <a
                              href={item.href}
                              onClick={() => setOpen(false)}
                              aria-current={current ? (item.page ? "page" : "location") : undefined}
                              className="group flex items-center justify-between py-5 text-3xl font-medium"
                            >
                              <span className="inline-flex items-center gap-3">
                                <span
                                  aria-hidden="true"
                                  className={cn(
                                    "size-1.5 rounded-full bg-accent transition-opacity duration-200",
                                    current ? "opacity-100" : "opacity-0",
                                  )}
                                />
                                {item.label}
                              </span>
                              <ArrowUpRight
                                className="size-5 text-muted transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                                aria-hidden="true"
                              />
                            </a>
                          </li>
                        );
                      })}
                    </ul>

                    <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
                      <ButtonLink href={site.resume} download variant="secondary">
                        Download résumé
                      </ButtonLink>
                      {socials.map((social) => {
                        const Icon = socialIcons[social.icon];
                        return (
                          <a
                            key={social.label}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="u-link inline-flex items-center gap-2 text-sm"
                          >
                            <Icon className="size-4" />
                            {social.label}
                          </a>
                        );
                      })}
                      <a href={mailto} className="u-link inline-flex items-center gap-2 text-sm">
                        Email
                      </a>
                    </div>
                  </nav>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>

        <span aria-hidden="true" className="scroll-progress absolute inset-x-0 bottom-0 h-px bg-accent" />
      </header>
    </>
  );
}
