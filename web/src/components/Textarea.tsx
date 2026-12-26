import { forwardRef, useId, useState, type TextareaHTMLAttributes } from "react";
import { cn, focusRing } from "./cn";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  hint?: string;
  error?: string;
  /** Shows "120 / 500" and stops typing at the limit. */
  maxLength?: number;
}

/** Multi-line text field, e.g. invoice notes. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, id, className, maxLength, rows = 4, onChange, value, defaultValue, ...rest },
  ref
) {
  const autoId = useId();
  const tid = id ?? autoId;
  const [count, setCount] = useState(String(value ?? defaultValue ?? "").length);
  const describedBy = [error ? `${tid}-error` : hint ? `${tid}-hint` : null, maxLength ? `${tid}-count` : null].filter(Boolean).join(" ") || undefined;
  return (
    <div className={cn("flex flex-col gap-1.5 font-body", className)}>
      <label htmlFor={tid} className="text-sm font-medium text-text">{label}</label>
      <textarea
        ref={ref}
        id={tid}
        rows={rows}
        maxLength={maxLength}
        value={value}
        defaultValue={defaultValue}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        onChange={(e) => { setCount(e.target.value.length); onChange?.(e); }}
        className={cn(
          "w-full resize-y rounded-lg border bg-surface px-3 py-2 text-base text-text placeholder:text-muted",
          "transition duration-fast ease-standard",
          error ? "border-danger" : "border-border hover:border-muted",
          focusRing
        )}
        {...rest}
      />
      <div className="flex justify-between gap-3 text-sm">
        {error ? <p id={`${tid}-error`} className="text-danger">{error}</p> : hint ? <p id={`${tid}-hint`} className="text-muted">{hint}</p> : <span />}
        {maxLength && <span id={`${tid}-count`} className="shrink-0 font-mono tabular-nums text-muted" aria-live="polite">{count} / {maxLength}</span>}
      </div>
    </div>
  );
});
