import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "./cn";

export interface CardProps extends HTMLAttributes<HTMLElement> {
  title?: string;
  description?: string;
  /** Right side of the header, e.g. a button or badge. */
  action?: ReactNode;
  footer?: ReactNode;
  /** Use "section" when the card is a landmark-worthy region. */
  as?: "div" | "section" | "article";
}

/** Surface for grouping related content. */
export function Card({ title, description, action, footer, as: Tag = "div", className, children, ...rest }: CardProps) {
  return (
    <Tag className={cn("rounded-card border border-border bg-surface font-body text-text", className)} {...rest}>
      {(title || action) && (
        <div className="flex items-start justify-between gap-4 px-5 pt-5">
          <div className="min-w-0">
            {title && <h3 className="font-heading text-md font-semibold tracking-tight">{title}</h3>}
            {description && <p className="mt-1 text-sm text-muted">{description}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className="px-5 py-5">{children}</div>
      {footer && <div className="border-t border-border px-5 py-4">{footer}</div>}
    </Tag>
  );
}
