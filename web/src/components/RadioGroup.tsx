import { useId } from "react";
import { cn } from "./cn";

export interface RadioOption {
  value: string;
  label: string;
  description?: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  label: string;
  options: RadioOption[];
  value: string;
  onChange: (value: string) => void;
  /** "cards" shows each option as a bordered box (good for plans or payment methods). */
  variant?: "list" | "cards";
  name?: string;
  className?: string;
}

/** Pick exactly one option. Uses real radio inputs, so arrow keys work. */
export function RadioGroup({ label, options, value, onChange, variant = "list", name, className }: RadioGroupProps) {
  const auto = useId();
  const group = name ?? auto;
  return (
    <fieldset className={cn("font-body", className)}>
      <legend className="mb-2 text-sm font-medium text-text">{label}</legend>
      <div className={cn("grid", variant === "cards" ? "gap-2 sm:grid-cols-2" : "gap-2")}>
        {options.map((o) => {
          const id = `${group}-${o.value}`;
          const checked = o.value === value;
          return (
            <label
              key={o.value}
              htmlFor={id}
              className={cn(
                "flex cursor-pointer items-start gap-3",
                variant === "cards" && "rounded-card border p-4 transition duration-fast ease-standard has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-accent",
                variant === "cards" && (checked ? "border-accent bg-subtle" : "border-border hover:border-muted"),
                o.disabled && "cursor-not-allowed opacity-50"
              )}
            >
              <span className="relative mt-0.5 inline-flex h-5 w-5 shrink-0">
                <input
                  id={id}
                  type="radio"
                  name={group}
                  value={o.value}
                  checked={checked}
                  disabled={o.disabled}
                  aria-describedby={o.description ? `${id}-d` : undefined}
                  onChange={() => onChange(o.value)}
                  className={cn(
                    "peer h-5 w-5 cursor-pointer appearance-none rounded-full border border-border bg-surface transition duration-fast ease-standard",
                    "checked:border-accent outline-none",
                    variant === "list" && "focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-bg"
                  )}
                />
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 m-auto h-2.5 w-2.5 scale-0 rounded-full bg-accent transition-transform duration-fast peer-checked:scale-100" />
              </span>
              <span className="flex flex-col">
                <span className="text-base font-medium text-text">{o.label}</span>
                {o.description && <span id={`${id}-d`} className="text-sm text-muted">{o.description}</span>}
              </span>
            </label>
          );
        })}
      </div>
    </fieldset>
  );
}
