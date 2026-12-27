import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn, focusRing } from "./cn";

export interface DatePickerProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  hint?: string;
  error?: string;
}

/**
 * Date field using the browser's own date picker, which is the most reliable choice
 * on phones and for screen readers. Value is "YYYY-MM-DD".
 */
export const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(function DatePicker(
  { label, hint, error, id, className, ...rest },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  const describedBy = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined;
  return (
    <div className={cn("flex flex-col gap-1.5 font-body", className)}>
      <label htmlFor={inputId} className="text-sm font-medium text-text">{label}</label>
      <input
        ref={ref}
        id={inputId}
        type="date"
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        className={cn(
          "h-control-md w-full rounded-lg border bg-surface px-3 text-base text-text",
          "transition duration-fast ease-standard",
          error ? "border-danger" : "border-border hover:border-muted",
          focusRing
        )}
        {...rest}
      />
      {error ? (
        <p id={`${inputId}-error`} className="text-sm text-danger">{error}</p>
      ) : hint ? (
        <p id={`${inputId}-hint`} className="text-sm text-muted">{hint}</p>
      ) : null}
    </div>
  );
});
