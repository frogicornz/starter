import type { ReactNode } from "react";
import { cn, focusRing } from "./cn";

export type AlertTone = "info" | "success" | "warning" | "danger";

export interface AlertProps {
  tone?: AlertTone;
  title: string;
  children?: ReactNode;
  /** e.g. a "Retry payment" Button. */
  action?: ReactNode;
  onDismiss?: () => void;
  className?: string;
}

const tones: Record<AlertTone, { bar: string; icon: string; glyph: string; word: string }> = {
  info: { bar: "border-l-info", icon: "text-info", glyph: "i", word: "Info" },
  success: { bar: "border-l-success", icon: "text-success", glyph: "✓", word: "Success" },
  warning: { bar: "border-l-warning", icon: "text-warning", glyph: "!", word: "Warning" },
  danger: { bar: "border-l-danger", icon: "text-danger", glyph: "!", word: "Error" },
};

/**
 * A message that stays on the page until it's fixed or dismissed (unlike a Toast).
 * Warnings and errors are announced to screen readers right away.
 */
export function Alert({ tone = "info", title, children, action, onDismiss, className }: AlertProps) {
  const t = tones[tone];
  const urgent = tone === "danger" || tone === "warning";
  return (
    <div role={urgent ? "alert" : "status"} className={cn("flex gap-3 rounded-lg border border-border border-l-4 bg-surface p-4 font-body", t.bar, className)}>
      <span aria-hidden="true" className={cn("mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-current text-xs font-bold leading-none", t.icon)}>{t.glyph}</span>
      <div className="min-w-0 flex-1">
        <p className="text-base font-semibold text-text"><span className="sr-only">{t.word}: </span>{title}</p>
        {children && <div className="mt-1 text-base text-muted">{children}</div>}
        {action && <div className="mt-3">{action}</div>}
      </div>
      {onDismiss && (
        <button type="button" aria-label="Dismiss" onClick={onDismiss} className={cn("-m-1 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted hover:bg-hover hover:text-text", focusRing)}>
          <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
        </button>
      )}
    </div>
  );
}
