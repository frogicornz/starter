import type { HTMLAttributes } from "react";
import { cn } from "./cn";

export type BadgeTone = "neutral" | "success" | "warning" | "danger" | "info" | "accent";

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  tone?: BadgeTone;
  /** Show a colored dot before the label (status style). */
  dot?: boolean;
}

const dotColor: Record<BadgeTone, string> = {
  neutral: "bg-muted",
  success: "bg-success",
  warning: "bg-warning",
  danger: "bg-danger",
  info: "bg-info",
  accent: "bg-accent",
};

const textColor: Record<BadgeTone, string> = {
  neutral: "text-muted",
  success: "text-success",
  warning: "text-warning",
  danger: "text-danger",
  info: "text-info",
  accent: "text-text",
};

/** Small status label. The text carries the meaning; color only reinforces it. */
export function Badge({ tone = "neutral", dot = true, className, children, ...rest }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-border bg-subtle px-2.5 py-0.5 font-body text-xs font-medium",
        textColor[tone],
        className
      )}
      {...rest}
    >
      {dot && <span className={cn("h-1.5 w-1.5 rounded-full", dotColor[tone])} aria-hidden="true" />}
      {children}
    </span>
  );
}
