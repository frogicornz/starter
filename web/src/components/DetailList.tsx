import type { ReactNode } from "react";
import { cn } from "./cn";

export interface Detail {
  label: string;
  value: ReactNode;
  /** Right-align and use the number font, for money and counts. */
  numeric?: boolean;
}

/** Label and value pairs, e.g. an invoice summary. Uses a real description list. */
export function DetailList({ items, columns = 1, className }: { items: Detail[]; columns?: 1 | 2; className?: string }) {
  return (
    <dl className={cn("grid gap-x-8 font-body", columns === 2 && "sm:grid-cols-2", className)}>
      {items.map((d) => (
        <div key={d.label} className="flex items-baseline justify-between gap-4 border-b border-border py-2.5 last:border-b-0 sm:[&:nth-last-child(2)]:border-b-0">
          <dt className="text-base text-muted">{d.label}</dt>
          <dd className={cn("text-base text-text", d.numeric && "font-mono tabular-nums", "text-right")}>{d.value}</dd>
        </div>
      ))}
    </dl>
  );
}
