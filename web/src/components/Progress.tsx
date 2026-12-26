import { useId } from "react";
import { cn } from "./cn";

export interface ProgressProps {
  label: string;
  /** 0 to max. Leave out for an "in progress, unknown amount" bar. */
  value?: number;
  max?: number;
  /** Text on the right, e.g. "$3,400 of $5,000". Defaults to a percentage. */
  valueText?: string;
  tone?: "accent" | "success" | "warning" | "danger";
  className?: string;
}

const fills = { accent: "bg-accent", success: "bg-success", warning: "bg-warning", danger: "bg-danger" };

/** Progress toward a goal or through a task. */
export function Progress({ label, value, max = 100, valueText, tone = "accent", className }: ProgressProps) {
  const id = useId();
  const known = typeof value === "number";
  const pct = known ? Math.max(0, Math.min(100, (value! / max) * 100)) : 0;
  const text = valueText ?? (known ? `${Math.round(pct)}%` : undefined);
  return (
    <div className={cn("flex flex-col gap-1.5 font-body", className)}>
      <div className="flex items-baseline justify-between gap-3 text-sm">
        <span id={id} className="font-medium text-text">{label}</span>
        {text && <span className="font-mono tabular-nums text-muted">{text}</span>}
      </div>
      <div
        role="progressbar"
        aria-labelledby={id}
        aria-valuemin={known ? 0 : undefined}
        aria-valuemax={known ? max : undefined}
        aria-valuenow={known ? value : undefined}
        aria-valuetext={known ? text : undefined}
        className="h-2 w-full overflow-hidden rounded-full bg-subtle"
      >
        <div
          className={cn("h-full rounded-full transition-[width] duration-slow ease-standard", fills[tone], !known && "w-1/3 animate-pulse motion-reduce:animate-none")}
          style={known ? { width: `${pct}%` } : undefined}
        />
      </div>
    </div>
  );
}
