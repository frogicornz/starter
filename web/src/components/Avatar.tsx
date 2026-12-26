import { useState } from "react";
import { cn } from "./cn";

export interface AvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
  /** Hide from screen readers when the name is already shown next to it. */
  decorative?: boolean;
}

const sizes = { sm: "h-7 w-7 text-xs", md: "h-9 w-9 text-sm", lg: "h-12 w-12 text-md" };

/** Initials from a name: "Harbor Bakery" -> "HB". */
export function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase() || "?";
}

/** Photo, or initials when there's no photo or it fails to load. */
export function Avatar({ name, src, size = "md", className, decorative }: AvatarProps) {
  const [broken, setBroken] = useState(false);
  const a11y = decorative ? { "aria-hidden": true as const } : { role: "img", "aria-label": name };
  return (
    <span
      {...a11y}
      className={cn("inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-subtle font-body font-semibold text-text", sizes[size], className)}
    >
      {src && !broken ? (
        <img src={src} alt="" className="h-full w-full object-cover" onError={() => setBroken(true)} />
      ) : (
        <span aria-hidden="true">{initials(name)}</span>
      )}
    </span>
  );
}
