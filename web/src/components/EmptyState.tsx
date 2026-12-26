import type { ReactNode } from "react";
import { cn } from "./cn";

export interface EmptyStateProps {
  title: string;
  description?: string;
  icon?: ReactNode;
  /** Usually one Button that fixes the empty state, e.g. "Create invoice". */
  action?: ReactNode;
  className?: string;
}

/** What to show when a list or page has nothing in it yet. Always say what to do next. */
export function EmptyState({ title, description, icon, action, className }: EmptyStateProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-3 rounded-card border border-dashed border-border px-6 py-10 text-center font-body", className)}>
      {icon && <div className="flex h-12 w-12 items-center justify-center rounded-full bg-subtle text-muted" aria-hidden="true">{icon}</div>}
      <div className="max-w-sm">
        <p className="font-heading text-md font-semibold text-text">{title}</p>
        {description && <p className="mt-1 text-base text-muted">{description}</p>}
      </div>
      {action && <div className="mt-1">{action}</div>}
    </div>
  );
}
