import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export const containerClass = "mx-auto w-full max-w-7xl px-6 lg:px-8";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn(containerClass, className)}>{children}</div>;
}
