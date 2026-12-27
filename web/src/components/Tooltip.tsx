import { cloneElement, useEffect, useId, useRef, useState, type ReactElement } from "react";
import { cn } from "./cn";

export interface TooltipProps {
  /** Short extra info. Never put essential info only in a tooltip. */
  content: string;
  /** One focusable element, e.g. a Button or an icon button. */
  children: ReactElement<{ "aria-describedby"?: string }>;
  side?: "top" | "bottom";
  className?: string;
}

/** Shows on hover and on keyboard focus; Escape hides it. Phones get it on long-press focus only, so keep it optional info. */
export function Tooltip({ content, children, side = "top", className }: TooltipProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const timer = useRef<number | undefined>(undefined);
  const show = () => { window.clearTimeout(timer.current); timer.current = window.setTimeout(() => setOpen(true), 150); };
  const hide = () => { window.clearTimeout(timer.current); setOpen(false); };
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  const child = cloneElement(children, { "aria-describedby": id });
  return (
    <span className={cn("relative inline-flex", className)} onMouseEnter={show} onMouseLeave={hide} onFocus={show} onBlur={hide}>
      {child}
      <span
        id={id}
        role="tooltip"
        className={cn(
          "pointer-events-none absolute left-1/2 z-30 w-max max-w-[16rem] -translate-x-1/2 rounded-md bg-text px-2.5 py-1.5 font-body text-sm text-bg shadow-md",
          "transition-opacity duration-fast ease-standard",
          side === "top" ? "bottom-full mb-2" : "top-full mt-2",
          open ? "opacity-100" : "opacity-0 invisible"
        )}
      >
        {content}
      </span>
    </span>
  );
}
