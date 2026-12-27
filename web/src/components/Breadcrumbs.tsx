import { cn, focusRing } from "./cn";

export interface Crumb {
  label: string;
  /** Leave out for the current page (always the last crumb). */
  href?: string;
}

/** Shows where you are: Invoices / INV-1042. The last item is the current page. */
export function Breadcrumbs({ items, className }: { items: Crumb[]; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn("font-body text-sm", className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((c, i) => {
          const last = i === items.length - 1;
          return (
            <li key={`${c.label}${i}`} className="flex items-center gap-1.5">
              {last || !c.href ? (
                <span aria-current={last ? "page" : undefined} className={last ? "font-medium text-text" : "text-muted"}>{c.label}</span>
              ) : (
                <a href={c.href} className={cn("rounded-sm text-muted underline-offset-2 hover:text-text hover:underline", focusRing)}>{c.label}</a>
              )}
              {!last && <span aria-hidden="true" className="text-muted">/</span>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
