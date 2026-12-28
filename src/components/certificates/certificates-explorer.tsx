"use client";

import * as Dialog from "@radix-ui/react-dialog";
import * as Tabs from "@radix-ui/react-tabs";
import { ArrowUpRight, X } from "lucide-react";
import { useState } from "react";
import { CertificateCard, formatCertificateDate } from "@/components/certificates/certificate-card";
import { CertificateSlider } from "@/components/certificates/certificate-slider";
import { certificateGroups, type Certificate } from "@/content/site";
import { cn } from "@/lib/utils";

const tab =
  "inline-flex h-10 items-center gap-2 rounded-full border border-line-strong px-4 text-sm transition-colors duration-200 hover:border-ink data-[state=active]:border-ink data-[state=active]:bg-ink data-[state=active]:text-paper";

const row = "grid grid-cols-2 gap-4 py-4";

/** Company tabs, one slider per issuer, and a detail sheet when a card is opened. */
export function CertificatesExplorer() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <>
      <Tabs.Root defaultValue={certificateGroups[0].company}>
        <Tabs.List aria-label="Issuing company" className="flex flex-wrap gap-2">
          {certificateGroups.map((group) => (
            <Tabs.Trigger key={group.company} value={group.company} className={tab}>
              {group.company}
              <span className="font-mono text-xs text-muted tabular-nums data-[state=active]:text-paper/70">
                {group.items.length}
              </span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>

        {certificateGroups.map((group) => (
          <Tabs.Content key={group.company} value={group.company} className="mt-12 outline-none">
            <CertificateSlider
              certificates={group.items}
              onOpen={setSelected}
              label={`${group.company} certificates`}
            />
          </Tabs.Content>
        ))}
      </Tabs.Root>

      <Dialog.Root
        open={selected !== null}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-ink/30 data-[state=open]:animate-fade-in" />
          <Dialog.Content className="fixed inset-y-0 right-0 z-50 w-full max-w-2xl overflow-y-auto bg-paper p-6 pt-safe outline-none data-[state=open]:animate-sheet-in sm:inset-auto sm:left-1/2 sm:top-1/2 sm:-translate-x-1/2 sm:-translate-y-1/2 sm:p-10">
            {selected ? (
              <>
                <Dialog.Title className="sr-only">{selected.title}</Dialog.Title>
                <Dialog.Description className="sr-only">
                  Certificate from {selected.company}, {formatCertificateDate(selected.date)}.
                </Dialog.Description>
                <Dialog.Close asChild>
                  <button
                    type="button"
                    aria-label="Close"
                    className="absolute top-4 right-4 inline-flex size-11 items-center justify-center rounded-full border border-line-strong transition-colors duration-200 hover:border-ink hover:bg-surface sm:top-6 sm:right-6"
                  >
                    <X className="size-5" aria-hidden="true" />
                  </button>
                </Dialog.Close>

                <div className="aspect-[3/2]">
                  <CertificateCard certificate={selected} />
                </div>

                <dl className="mt-8 divide-y divide-line border-y border-line">
                  <div className={row}>
                    <dt className="font-mono text-xs text-muted">Issued by</dt>
                    <dd>{selected.company}</dd>
                  </div>
                  <div className={row}>
                    <dt className="font-mono text-xs text-muted">Date</dt>
                    <dd className="tabular-nums">{formatCertificateDate(selected.date)}</dd>
                  </div>
                  <div className={row}>
                    <dt className="font-mono text-xs text-muted">Category</dt>
                    <dd>{selected.category}</dd>
                  </div>
                  {selected.credentialId ? (
                    <div className={row}>
                      <dt className="font-mono text-xs text-muted">Credential ID</dt>
                      <dd className="font-mono text-sm break-all">{selected.credentialId}</dd>
                    </div>
                  ) : null}
                </dl>

                {selected.verifyUrl ? (
                  <a
                    href={selected.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "mt-6 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-medium text-paper",
                      "transition-colors duration-200 hover:bg-ink-soft",
                    )}
                  >
                    Verify credential <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                ) : null}
              </>
            ) : null}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </>
  );
}
