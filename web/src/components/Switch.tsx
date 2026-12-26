import { useId } from "react";
import { cn, focusRing } from "./cn";

export interface SwitchProps {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  disabled?: boolean;
  className?: string;
}

/** On/off setting that takes effect right away. For choices saved with a form, use Checkbox. */
export function Switch({ label, description, checked, onChange, disabled, className }: SwitchProps) {
  const id = useId();
  return (
    <div className={cn("flex items-start justify-between gap-4 font-body", className)}>
      <span className="flex flex-col">
        <label htmlFor={id} className="cursor-pointer text-base font-medium text-text">{label}</label>
        {description && <span id={`${id}-desc`} className="text-sm text-muted">{description}</span>}
      </span>
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-describedby={description ? `${id}-desc` : undefined}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        className={cn(
          "relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border transition-colors duration-base ease-standard",
          checked ? "border-accent bg-accent" : "border-border bg-subtle",
          "disabled:cursor-not-allowed disabled:opacity-50",
          focusRing
        )}
      >
        <span
          aria-hidden="true"
          className={cn(
            "inline-block h-[18px] w-[18px] rounded-full shadow-sm transition-transform duration-base ease-standard motion-reduce:transition-none",
            checked ? "translate-x-[22px] bg-on-accent" : "translate-x-[2px] bg-muted"
          )}
        />
      </button>
    </div>
  );
}
