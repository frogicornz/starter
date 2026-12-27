import { cn } from "./cn";

export interface StepsProps {
  steps: string[];
  /** Index of the current step (0-based). */
  current: number;
  label?: string;
  className?: string;
}

/** Shows progress through a multi-step flow: 1 Details → 2 Items → 3 Send. */
export function Steps({ steps, current, label = "Progress", className }: StepsProps) {
  return (
    <nav aria-label={label} className={cn("font-body", className)}>
      <ol className="flex items-center gap-2">
        {steps.map((s, i) => {
          const done = i < current;
          const now = i === current;
          return (
            <li key={s} aria-current={now ? "step" : undefined} className={cn("flex items-center gap-2", i < steps.length - 1 && "flex-1")}>
              <span className={cn(
                "inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-sm font-semibold",
                done ? "border-accent bg-accent text-on-accent" : now ? "border-accent text-text" : "border-border text-muted"
              )}>
                {done ? <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2.25" strokeLinecap="round" strokeLinejoin="round" /></svg> : i + 1}
              </span>
              <span className={cn("whitespace-nowrap text-sm", now ? "font-semibold text-text" : done ? "text-text" : "text-muted", !now && "hidden sm:inline")}>
                {s}<span className="sr-only">{done ? " (done)" : now ? " (current)" : ""}</span>
              </span>
              {i < steps.length - 1 && <span aria-hidden="true" className={cn("h-px flex-1", done ? "bg-accent" : "bg-border")} />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
