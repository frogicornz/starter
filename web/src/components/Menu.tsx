import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { cn, focusRing } from "./cn";

export interface MenuItem {
  label: string;
  onSelect: () => void;
  /** "danger" for destructive actions like Delete. */
  tone?: "default" | "danger";
  disabled?: boolean;
  /** Draw a line above this item. */
  separatorBefore?: boolean;
}

export interface MenuProps {
  /** Accessible name of the trigger, e.g. "Actions for Harbor Bakery". */
  label: string;
  items: MenuItem[];
  /** Trigger content; defaults to a "…" icon. */
  trigger?: ReactNode;
  align?: "start" | "end";
  /** Shown above the items, e.g. the signed-in user's name and email. */
  header?: ReactNode;
  /** Classes for the trigger button (e.g. to make it round). */
  triggerClassName?: string;
  className?: string;
}

/**
 * Dropdown of actions (row actions, "more" menus).
 * Keyboard: Enter/Space/ArrowDown opens; arrows, Home, End move; Escape closes and returns focus.
 */
export function Menu({ label, items, trigger, align = "end", header, triggerClassName, className }: MenuProps) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const btnRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const enabled = items.map((it, i) => (it.disabled ? -1 : i)).filter((i) => i >= 0);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e: MouseEvent) => { if (!wrapRef.current?.contains(e.target as Node)) setOpen(false); };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, [open]);

  useEffect(() => {
    if (open) listRef.current?.querySelectorAll<HTMLElement>("[role=menuitem]")[active]?.focus();
  }, [open, active]);

  const openAt = (i: number) => { setActive(i); setOpen(true); };
  const close = (refocus = true) => { setOpen(false); if (refocus) btnRef.current?.focus(); };
  const move = (dir: 1 | -1) => {
    const pos = enabled.indexOf(active);
    setActive(enabled[(pos + dir + enabled.length) % enabled.length]);
  };

  return (
    <div ref={wrapRef} className={cn("relative inline-block font-body", className)}>
      <button
        ref={btnRef}
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => (open ? close(false) : openAt(enabled[0] ?? 0))}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") { e.preventDefault(); openAt(enabled[0] ?? 0); }
          if (e.key === "ArrowUp") { e.preventDefault(); openAt(enabled[enabled.length - 1] ?? 0); }
        }}
        className={cn("inline-flex h-control-sm min-w-[2rem] items-center justify-center rounded-button px-2 text-text hover:bg-hover transition duration-fast ease-standard", focusRing, triggerClassName)}
      >
        {trigger ?? (
          <svg className="h-4 w-4" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><circle cx="3" cy="8" r="1.5" /><circle cx="8" cy="8" r="1.5" /><circle cx="13" cy="8" r="1.5" /></svg>
        )}
      </button>
      {open && (
        <ul
          ref={listRef}
          id={menuId}
          role="menu"
          aria-label={label}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") { e.preventDefault(); move(1); }
            else if (e.key === "ArrowUp") { e.preventDefault(); move(-1); }
            else if (e.key === "Home") { e.preventDefault(); setActive(enabled[0]); }
            else if (e.key === "End") { e.preventDefault(); setActive(enabled[enabled.length - 1]); }
            else if (e.key === "Escape") { e.preventDefault(); close(); }
            else if (e.key === "Tab") setOpen(false);
          }}
          className={cn(
            "absolute z-20 mt-1 min-w-[11rem] rounded-lg border border-border bg-surface p-1 shadow-md",
            align === "end" ? "right-0" : "left-0"
          )}
        >
          {header && <li role="none" className="mb-1 border-b border-border px-3 pb-2 pt-1.5">{header}</li>}
          {items.map((it, i) => (
            <li key={it.label} role="none" className={it.separatorBefore ? "mt-1 border-t border-border pt-1" : undefined}>
              <button
                type="button"
                role="menuitem"
                tabIndex={i === active ? 0 : -1}
                disabled={it.disabled}
                onClick={() => { close(); it.onSelect(); }}
                className={cn(
                  "flex h-control-sm w-full items-center rounded-md px-3 text-left text-base outline-none",
                  "hover:bg-hover focus-visible:bg-hover disabled:cursor-not-allowed disabled:opacity-40",
                  it.tone === "danger" ? "text-danger" : "text-text"
                )}
              >
                {it.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
