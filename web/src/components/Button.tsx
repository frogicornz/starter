import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn, focusRing } from "./cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
}

const variants: Record<ButtonVariant, string> = {
  primary: "bg-accent text-on-accent hover:brightness-95 active:brightness-90",
  secondary: "bg-surface text-text border border-border hover:bg-hover",
  ghost: "bg-transparent text-text hover:bg-hover",
  danger: "bg-danger text-on-danger hover:brightness-95",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-control-sm px-3 text-sm",
  md: "h-control-md px-4 text-base",
  lg: "h-control-lg px-5 text-md",
};

/** Primary action control. Use one primary button per view. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "primary", size = "md", loading = false, disabled, className, children, ...rest },
  ref
) {
  return (
    <button
      ref={ref}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-button font-body font-medium whitespace-nowrap",
        "transition duration-base ease-standard disabled:opacity-50 disabled:cursor-not-allowed",
        focusRing,
        variants[variant],
        sizes[size],
        className
      )}
      {...rest}
    >
      {loading && (
        <svg className="h-4 w-4 animate-spin motion-reduce:animate-none" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.25" strokeWidth="3" />
          <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
        </svg>
      )}
      {children}
    </button>
  );
});
