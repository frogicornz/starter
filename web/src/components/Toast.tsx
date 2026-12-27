import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { cn, focusRing } from "./cn";

export type ToastTone = "neutral" | "success" | "danger";

interface ToastItem {
  id: number;
  title: string;
  description?: string;
  tone: ToastTone;
}

interface ToastApi {
  show: (t: { title: string; description?: string; tone?: ToastTone; duration?: number }) => void;
}

const ToastContext = createContext<ToastApi | null>(null);

const toneBar: Record<ToastTone, string> = {
  neutral: "bg-muted",
  success: "bg-success",
  danger: "bg-danger",
};

/** Wrap your app once. Toasts are announced politely to screen readers. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const next = useRef(1);
  const timers = useRef(new Map<number, ReturnType<typeof setTimeout>>());

  const dismiss = useCallback((id: number) => {
    setItems((xs) => xs.filter((x) => x.id !== id));
    const t = timers.current.get(id);
    if (t) clearTimeout(t);
    timers.current.delete(id);
  }, []);

  const show = useCallback<ToastApi["show"]>(
    ({ title, description, tone = "neutral", duration = 5000 }) => {
      const id = next.current++;
      setItems((xs) => [...xs.slice(-2), { id, title, description, tone }]);
      timers.current.set(id, setTimeout(() => dismiss(id), duration));
    },
    [dismiss]
  );

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  return (
    <ToastContext.Provider value={{ show }}>
      {children}
      <div aria-live="polite" role="status" className="pointer-events-none fixed bottom-4 right-4 z-50 flex w-[min(92vw,360px)] flex-col gap-2">
        {items.map((t) => (
          <div key={t.id} className="pointer-events-auto flex overflow-hidden rounded-card border border-border bg-surface font-body text-text shadow-md">
            <span className={cn("w-1 shrink-0", toneBar[t.tone])} aria-hidden="true" />
            <div className="flex flex-1 items-start gap-3 p-4">
              <div className="min-w-0 flex-1">
                <p className="text-base font-medium">{t.title}</p>
                {t.description && <p className="mt-0.5 text-sm text-muted">{t.description}</p>}
              </div>
              <button
                type="button"
                onClick={() => dismiss(t.id)}
                aria-label="Dismiss notification"
                className={cn("-m-1 inline-flex h-7 w-7 items-center justify-center rounded-md text-muted hover:bg-hover hover:text-text", focusRing)}
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                </svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

/** const toast = useToast(); toast.show({ title: "Invoice sent", tone: "success" }) */
export function useToast(): ToastApi {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx;
}
