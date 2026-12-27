import { cn, focusRing } from "./cn";

export interface PaginationProps {
  page: number;
  pageCount: number;
  onChange: (page: number) => void;
  label?: string;
  className?: string;
}

/** Page numbers to show, with "…" for gaps: 1 … 4 5 6 … 12 */
export function pageList(page: number, count: number): Array<number | "…"> {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const set = new Set([1, count, page - 1, page, page + 1]);
  const nums = [...set].filter((n) => n >= 1 && n <= count).sort((a, b) => a - b);
  const out: Array<number | "…"> = [];
  nums.forEach((n, i) => { if (i && n - (nums[i - 1] as number) > 1) out.push("…"); out.push(n); });
  return out;
}

const btn = "inline-flex h-control-sm min-w-[2rem] items-center justify-center rounded-button px-2 text-sm font-medium transition duration-fast ease-standard";

/** Previous / next and page numbers for long lists. */
export function Pagination({ page, pageCount, onChange, label = "Pages", className }: PaginationProps) {
  if (pageCount <= 1) return null;
  return (
    <nav aria-label={label} className={cn("flex items-center gap-1 font-body text-text", className)}>
      <button type="button" className={cn(btn, "hover:bg-hover disabled:opacity-40", focusRing)} disabled={page <= 1} onClick={() => onChange(page - 1)}>
        <span aria-hidden="true">←</span><span className="ml-1 hidden sm:inline">Previous</span><span className="sr-only sm:hidden">Previous page</span>
      </button>
      <ul className="flex items-center gap-1">
        {pageList(page, pageCount).map((p, i) =>
          p === "…" ? (
            <li key={`gap${i}`} className="px-1 text-sm text-muted" aria-hidden="true">…</li>
          ) : (
            <li key={p}>
              <button
                type="button"
                aria-current={p === page ? "page" : undefined}
                aria-label={`Page ${p}`}
                onClick={() => onChange(p)}
                className={cn(btn, p === page ? "bg-accent text-on-accent" : "hover:bg-hover", focusRing)}
              >
                {p}
              </button>
            </li>
          )
        )}
      </ul>
      <button type="button" className={cn(btn, "hover:bg-hover disabled:opacity-40", focusRing)} disabled={page >= pageCount} onClick={() => onChange(page + 1)}>
        <span className="mr-1 hidden sm:inline">Next</span><span className="sr-only sm:hidden">Next page</span><span aria-hidden="true">→</span>
      </button>
    </nav>
  );
}
