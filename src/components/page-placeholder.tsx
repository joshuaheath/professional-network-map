import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function PagePlaceholder({
  icon: Icon,
  title,
  description,
  planned,
  children,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
  planned: string[];
  children?: ReactNode;
}) {
  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">{title}</h1>
          <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
        </div>
        <Badge variant="secondary" className="shrink-0">
          Coming soon
        </Badge>
      </div>

      <section className="glass-panel mt-8 rounded-2xl p-6 sm:p-8">
        <div className="flex size-12 items-center justify-center rounded-full border border-ink/80 bg-accent text-accent-foreground">
          <Icon className="size-5" aria-hidden="true" />
        </div>
        <h2 className="mt-4 text-lg font-semibold text-foreground">What this page will do</h2>
        <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
          {planned.map((item) => (
            <li key={item} className="flex gap-2">
              <span aria-hidden="true" className="mt-1.5 size-1.5 shrink-0 rounded-full bg-primary" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
        {children ? <div className="mt-6 flex flex-wrap gap-3">{children}</div> : null}
      </section>
    </div>
  );
}
