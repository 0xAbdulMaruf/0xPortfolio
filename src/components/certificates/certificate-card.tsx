import type { Certificate } from "@/content/site";
import { cn } from "@/lib/utils";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "2024-06" → "Jun 2024"; "2023" → "2023". */
export function formatCertificateDate(value: string): string {
  const [year, month] = value.split("-").map(Number);
  return month ? `${MONTHS[month - 1]} ${year}` : String(year);
}

/** The issuer's monogram in a thin ring — a stand-in for brand logos, in the site's own style. */
export function Seal({ mark, className }: { mark: string; className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-ink font-mono text-xs text-ink",
        className,
      )}
    >
      {mark}
    </span>
  );
}

/**
 * One certificate. Shows a scan of the real certificate when there is one;
 * otherwise a typographic card carrying the same information.
 */
export function CertificateCard({
  certificate,
  size = "full",
}: {
  certificate: Certificate;
  size?: "full" | "mini";
}) {
  const mini = size === "mini";

  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col border border-line-strong bg-surface",
        mini ? "p-4" : "p-5 sm:p-8",
      )}
    >
      {certificate.image ? (
        <picture>
          <source srcSet={certificate.image.replace(/\.jpg$/, ".webp")} type="image/webp" />
          <img
            src={certificate.image}
            alt={`${certificate.title} — certificate`}
            loading="lazy"
            decoding="async"
            className={cn("absolute object-contain", mini ? "inset-3" : "inset-4 sm:inset-6")}
          />
        </picture>
      ) : (
        <>
          <div className="flex items-start justify-between gap-4">
            <span className="inline-flex items-center gap-3">
              <Seal mark={certificate.mark} className={mini ? "size-7 text-[10px]" : undefined} />
              <span className="font-mono text-xs text-muted">{certificate.company}</span>
            </span>
            {!mini ? (
              <span className="font-mono text-xs text-muted tabular-nums">
                {formatCertificateDate(certificate.date)}
              </span>
            ) : null}
          </div>

          <div className="flex flex-1 items-center justify-center py-4">
            <p
              className={cn(
                "font-serif text-center leading-tight text-balance",
                mini ? "text-xl" : "text-3xl sm:text-4xl",
              )}
            >
              {certificate.title}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 font-mono text-xs text-muted">
            <span>{certificate.category}</span>
            {!mini ? <span>Completed</span> : null}
          </div>
        </>
      )}
    </div>
  );
}
