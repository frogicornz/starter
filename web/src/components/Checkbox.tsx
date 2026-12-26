import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn } from "./cn";

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  label: string;
  description?: string;
}

/** Real checkbox input (keyboard and screen-reader friendly) with a custom look. */
export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, description, id, className, ...rest },
  ref
) {
  const autoId = useId();
  const boxId = id ?? autoId;
  return (
    <div className={cn("flex items-start gap-3 font-body", className)}>
      <span className="relative mt-0.5 inline-flex h-5 w-5 shrink-0">
        <input
          ref={ref}
          id={boxId}
          type="checkbox"
          aria-describedby={description ? `${boxId}-desc` : undefined}
          className={cn(
            "peer h-5 w-5 cursor-pointer appearance-none rounded-sm border border-border bg-surface",
            "transition duration-fast ease-standard checked:border-accent checked:bg-accent",
            "outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg",
            "disabled:cursor-not-allowed disabled:opacity-50"
          )}
          {...rest}
        />
        <svg className="pointer-events-none absolute inset-0 m-auto h-3.5 w-3.5 text-on-accent opacity-0 peer-checked:opacity-100" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="M3.5 8.5l3 3 6-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </span>
      <span className="flex flex-col">
        <label htmlFor={boxId} className="cursor-pointer text-base font-medium text-text">{label}</label>
        {description && <span id={`${boxId}-desc`} className="text-sm text-muted">{description}</span>}
      </span>
    </div>
  );
});
