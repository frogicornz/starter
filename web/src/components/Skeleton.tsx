import { cn } from "./cn";

/** A grey placeholder shape shown while content loads. Pulses unless the user prefers reduced motion. */
export function Skeleton({ className, circle }: { className?: string; circle?: boolean }) {
  return <span aria-hidden="true" className={cn("block animate-pulse bg-border motion-reduce:animate-none", circle ? "rounded-full" : "rounded-md", className)} />;
}

/** Ready-made loading placeholder for a list of rows. Announces "Loading" to screen readers. */
export function SkeletonList({ rows = 4, label = "Loading", className }: { rows?: number; label?: string; className?: string }) {
  return (
    <div role="status" aria-label={label} className={cn("divide-y divide-border", className)}>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="flex items-center gap-3 py-3">
          <Skeleton circle className="h-9 w-9" />
          <div className="flex-1 space-y-2">
            <Skeleton className={cn("h-3.5", ["w-2/5", "w-1/2", "w-1/3", "w-3/5"][i % 4])} />
            <Skeleton className="h-3 w-1/4" />
          </div>
          <Skeleton className="h-3.5 w-16" />
        </div>
      ))}
    </div>
  );
}
