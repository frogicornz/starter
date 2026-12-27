import type { ReactNode } from "react";
import { cn } from "./cn";

export interface Column<Row> {
  key: string;
  header: string;
  /** Right-align numbers and money. */
  align?: "left" | "right";
  /** Relative column width, e.g. "20%". */
  width?: string;
  render?: (row: Row) => ReactNode;
}

export interface TableProps<Row> {
  columns: Column<Row>[];
  rows: Row[];
  /** Which field identifies a row; it becomes the row header for screen readers. */
  rowKey: keyof Row;
  caption?: string;
  emptyText?: string;
  className?: string;
}

/** Data table. Scrolls sideways on small screens instead of squashing columns. */
export function Table<Row extends object>({
  columns,
  rows,
  rowKey,
  caption,
  emptyText = "Nothing here yet.",
  className,
}: TableProps<Row>) {
  const cell = (c: Column<Row>) => cn("px-5 py-3.5 whitespace-nowrap", c.align === "right" ? "text-right tabular-nums font-mono" : "text-left");
  return (
    <div className={cn("overflow-x-auto rounded-card border border-border bg-surface", className)}>
      <table className="w-full min-w-[640px] border-separate border-spacing-0 font-body text-base text-text">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr>
            {columns.map((c) => (
              <th
                key={c.key}
                scope="col"
                style={c.width ? { width: c.width } : undefined}
                className={cn(cell(c), "border-b border-border py-3 text-xs font-medium text-muted font-body")}
              >
                {c.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-5 py-10 text-center text-muted">{emptyText}</td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={String(row[rowKey])} className="transition-colors duration-fast hover:bg-subtle">
                {columns.map((c, ci) => {
                  const content = c.render ? c.render(row) : ((row as Record<string, unknown>)[c.key] as ReactNode);
                  const border = i < rows.length - 1 ? "border-b border-border" : "";
                  return ci === 0 ? (
                    <th key={c.key} scope="row" className={cn(cell(c), border, "font-medium")}>{content}</th>
                  ) : (
                    <td key={c.key} className={cn(cell(c), border)}>{content}</td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
