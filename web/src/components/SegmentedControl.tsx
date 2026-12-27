import { useRef } from "react";
import { cn, focusRing } from "./cn";

export interface SegmentedControlProps {
  label: string;
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  size?: "sm" | "md";
  className?: string;
}

/** 2–5 mutually exclusive choices shown side by side, e.g. Week / Month / Year. Arrow keys move. */
export function SegmentedControl({ label, options, value, onChange, size = "md", className }: SegmentedControlProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const idx = options.findIndex((o) => o.value === value);
  const go = (i: number) => { const n = (i + options.length) % options.length; onChange(options[n].value); refs.current[n]?.focus(); };
  return (
    <div role="radiogroup" aria-label={label} className={cn("inline-flex rounded-button border border-border bg-subtle p-0.5 font-body", className)}>
      {options.map((o, i) => {
        const on = o.value === value;
        return (
          <button
            key={o.value}
            ref={(el) => { refs.current[i] = el; }}
            type="button"
            role="radio"
            aria-checked={on}
            tabIndex={on || (idx < 0 && i === 0) ? 0 : -1}
            onClick={() => onChange(o.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowRight" || e.key === "ArrowDown") { e.preventDefault(); go(i + 1); }
              if (e.key === "ArrowLeft" || e.key === "ArrowUp") { e.preventDefault(); go(i - 1); }
            }}
            className={cn(
              "rounded-[calc(var(--fz-radius-button)-2px)] px-3 font-medium transition duration-fast ease-standard",
              size === "sm" ? "h-7 text-sm" : "h-8 text-base",
              on ? "bg-surface text-text shadow-sm" : "text-muted hover:text-text",
              focusRing
            )}
          >
            {o.label}
          </button>
        );
      })}
    </div>
  );
}
