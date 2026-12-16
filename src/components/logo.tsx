import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={cn("size-8", className)}>
      <rect width="64" height="64" rx="16" className="fill-primary" />
      <g className="stroke-primary-foreground" strokeWidth="3" strokeLinecap="round">
        <path d="M32 32 16 18M32 32l17-11M32 32 19 48M32 32l16 14M16 18l33 3" />
      </g>
      <circle cx="32" cy="32" r="9" className="fill-primary-foreground" />
      <circle cx="16" cy="18" r="5.5" className="fill-accent" />
      <circle cx="49" cy="21" r="5.5" className="fill-accent" />
      <circle cx="19" cy="48" r="5.5" className="fill-accent" />
      <circle cx="48" cy="46" r="5.5" className="fill-accent" />
    </svg>
  );
}

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <LogoMark />
      <span className="font-display text-base font-semibold tracking-tight text-foreground">
        {compact ? "PNM" : "Networking Map"}
      </span>
    </span>
  );
}
