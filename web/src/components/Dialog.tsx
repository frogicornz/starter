import { useEffect, useId, useRef, type ReactNode } from "react";
import { cn, focusRing } from "./cn";

export interface DialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  children?: ReactNode;
  /** Buttons for the bottom row, e.g. Cancel + Confirm. */
  actions?: ReactNode;
  className?: string;
}

/**
 * Modal dialog built on the native <dialog> element: focus is trapped,
 * Escape closes it, and focus returns to the opener automatically.
 */
export function Dialog({ open, onClose, title, description, children, actions, className }: DialogProps) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby={titleId}
      aria-describedby={description ? descId : undefined}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className={cn(
        "m-auto w-[min(92vw,480px)] rounded-card border border-border bg-surface p-0 font-body text-text shadow-md",
        "backdrop:bg-black/40",
        className
      )}
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="font-heading text-xl font-semibold tracking-tight">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className={cn("-m-1 inline-flex h-8 w-8 items-center justify-center rounded-md text-muted hover:bg-hover hover:text-text", focusRing)}
          >
            <svg className="h-4 w-4" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </button>
        </div>
        {description && <p id={descId} className="mt-2 text-base text-muted">{description}</p>}
        {children && <div className="mt-5">{children}</div>}
        {actions && <div className="mt-6 flex flex-wrap justify-end gap-2">{actions}</div>}
      </div>
    </dialog>
  );
}
