import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

const base =
  "inline-flex select-none items-center justify-center gap-2 rounded-full font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-95";

const variants = {
  primary: "bg-ink text-paper hover:bg-ink-soft",
  secondary:
    "border border-line-strong bg-transparent text-ink hover:border-ink hover:bg-surface",
  ghost: "text-ink hover:bg-ink/5",
} as const;

const sizes = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-5 text-sm",
} as const;

export type ButtonVariant = keyof typeof variants;
export type ButtonSize = keyof typeof sizes;

export function buttonLinkClass({
  variant = "primary",
  size = "md",
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonLinkProps = ComponentProps<"a"> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function ButtonLink({ variant = "primary", size = "md", className, ...props }: ButtonLinkProps) {
  return <a className={buttonLinkClass({ variant, size, className })} {...props} />;
}
