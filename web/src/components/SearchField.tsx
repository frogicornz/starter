import { forwardRef, useId, type InputHTMLAttributes } from "react";
import { cn, focusRing } from "./cn";

export interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "onChange"> {
  /** Read by screen readers; shown only if showLabel is true. */
  label: string;
  showLabel?: boolean;
  value: string;
  onValueChange: (value: string) => void;
}

/** Search box with an icon and a clear button. Escape also clears it. */
export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  { label, showLabel, value, onValueChange, id, className, placeholder = "Search", onKeyDown, ...rest },
  ref
) {
  const autoId = useId();
  const inputId = id ?? autoId;
  return (
    <div className={cn("flex flex-col gap-1.5 font-body", className)}>
      <label htmlFor={inputId} className={showLabel ? "text-sm font-medium text-text" : "sr-only"}>{label}</label>
      <div className="relative">
        <svg className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <circle cx="7" cy="7" r="4.75" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 10.5L14 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        <input
          ref={ref}
          id={inputId}
          type="search"
          value={value}
          placeholder={placeholder}
          onChange={(e) => onValueChange(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Escape" && value) { e.preventDefault(); onValueChange(""); } onKeyDown?.(e); }}
          className={cn(
            "h-control-md w-full rounded-lg border border-border bg-surface pl-9 pr-9 text-base text-text placeholder:text-muted",
            "hover:border-muted transition duration-fast ease-standard [&::-webkit-search-cancel-button]:appearance-none",
            focusRing
          )}
          {...rest}
        />
        {value && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => onValueChange("")}
            className={cn("absolute right-1.5 top-1/2 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-muted hover:bg-hover hover:text-text", focusRing)}
          >
            <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" /></svg>
          </button>
        )}
      </div>
    </div>
  );
});
