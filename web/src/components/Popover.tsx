import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn, focusRing } from "./cn";

export interface PopoverProps {
  /** Text or content of the button that opens it. */
  trigger: ReactNode;
  /** Accessible name of the panel, e.g. "Filter invoices". */
  label: string;
  /** Panel content; may hold fields and buttons. Receives close(). */
  children: (close: () => void) => ReactNode;
  align?: "start" | "end";
  className?: string;
}

/**
 * A small panel attached to a button, for quick filters or settings.
 * Unlike a Menu it can hold any content. Escape or clicking outside closes it and focus goes back to the button.
 */
export function Popover({ trigger, label, children, align = "start", className }: PopoverProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrap = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const close = (refocus = true) => { setOpen(false); if (refocus) btn.current?.focus(); };
  useEffect(() => {
    if (!open) return;
    panel.current?.querySelector<HTMLElement>("input, select, textarea, button, [href], [tabindex]:not([tabindex='-1'])")?.focus();
    const onDoc = (e: MouseEvent) => { if (!wrap.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { e.preventDefault(); close(); } };
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("mousedown", onDoc); document.removeEventListener("keydown", onKey); };
  }, [open]);
  return (
    <div ref={wrap} className={cn("relative inline-block font-body", className)}>
      <button
        ref={btn}
        type="button"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        onClick={() => (open ? close(false) : setOpen(true))}
        className={cn("inline-flex h-control-md items-center gap-2 rounded-button border border-border bg-surface px-4 text-base font-medium text-text hover:bg-hover transition duration-fast ease-standard", focusRing)}
      >
        {trigger}
        <svg className={cn("h-3.5 w-3.5 text-muted transition-transform duration-fast", open && "rotate-180")} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      {open && (
        <div
          ref={panel}
          id={id}
          role="dialog"
          aria-label={label}
          className={cn("absolute z-20 mt-2 w-72 max-w-[calc(100vw-2rem)] rounded-card border border-border bg-surface p-4 shadow-md", align === "end" ? "right-0" : "left-0")}
        >
          {children(() => close())}
        </div>
      )}
    </div>
  );
}
