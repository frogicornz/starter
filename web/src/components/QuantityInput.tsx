import { useId } from "react";
import { cn, focusRing } from "./cn";

export interface QuantityInputProps {
  label: string;
  value: number;
  onChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  /** Hide the label visually (e.g. inside a table row); it's still read aloud. */
  hideLabel?: boolean;
  className?: string;
}

/** − 1 + control for counts. Typing works too; arrow keys step. */
export function QuantityInput({ label, value, onChange, min = 0, max = 9999, step = 1, hideLabel, className }: QuantityInputProps) {
  const id = useId();
  const clamp = (n: number) => Math.min(max, Math.max(min, Number.isFinite(n) ? n : min));
  const btn = cn("inline-flex h-full w-9 items-center justify-center text-lg text-text hover:bg-hover disabled:opacity-35 disabled:hover:bg-transparent", focusRing);
  return (
    <div className={cn("flex flex-col gap-1.5 font-body", className)}>
      <label htmlFor={id} className={hideLabel ? "sr-only" : "text-sm font-medium text-text"}>{label}</label>
      <div className="inline-flex h-control-md w-fit items-stretch overflow-hidden rounded-lg border border-border bg-surface">
        <button type="button" aria-label={`Decrease ${label}`} disabled={value <= min} onClick={() => onChange(clamp(value - step))} className={btn}>−</button>
        <input
          id={id}
          type="text"
          inputMode="numeric"
          role="spinbutton"
          aria-valuenow={value}
          aria-valuemin={min}
          aria-valuemax={max}
          value={value}
          onChange={(e) => { const n = parseInt(e.target.value.replace(/\D/g, ""), 10); onChange(clamp(Number.isNaN(n) ? min : n)); }}
          onKeyDown={(e) => {
            if (e.key === "ArrowUp") { e.preventDefault(); onChange(clamp(value + step)); }
            if (e.key === "ArrowDown") { e.preventDefault(); onChange(clamp(value - step)); }
          }}
          className="w-12 border-x border-border bg-transparent text-center font-mono text-base tabular-nums text-text outline-none focus-visible:bg-subtle"
        />
        <button type="button" aria-label={`Increase ${label}`} disabled={value >= max} onClick={() => onChange(clamp(value + step))} className={btn}>+</button>
      </div>
    </div>
  );
}
