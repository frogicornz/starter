import { useId, useState, type ReactNode } from "react";
import { cn, focusRing } from "./cn";

export interface AccordionItem {
  title: string;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  /** Let more than one section be open at once. */
  multiple?: boolean;
  defaultOpen?: number[];
  /** Heading level of each section title, to fit the page outline. */
  headingLevel?: 2 | 3 | 4;
  className?: string;
}

/** Sections that open and close, e.g. FAQs or grouped settings. */
export function Accordion({ items, multiple, defaultOpen = [], headingLevel = 3, className }: AccordionProps) {
  const [open, setOpen] = useState<number[]>(defaultOpen);
  const base = useId();
  const H = `h${headingLevel}` as "h3";
  const toggle = (i: number) => setOpen((o) => (o.includes(i) ? o.filter((x) => x !== i) : multiple ? [...o, i] : [i]));
  return (
    <div className={cn("divide-y divide-border rounded-card border border-border bg-surface font-body", className)}>
      {items.map((it, i) => {
        const isOpen = open.includes(i);
        return (
          <div key={it.title}>
            <H className="m-0">
              <button
                type="button"
                id={`${base}-b${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-p${i}`}
                onClick={() => toggle(i)}
                className={cn("flex min-h-[3rem] w-full items-center justify-between gap-4 px-5 py-3 text-left text-base font-medium text-text hover:bg-hover", focusRing)}
              >
                {it.title}
                <svg className={cn("h-4 w-4 shrink-0 text-muted transition-transform duration-base ease-standard motion-reduce:transition-none", isOpen && "rotate-180")} viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </H>
            <div id={`${base}-p${i}`} role="region" aria-labelledby={`${base}-b${i}`} hidden={!isOpen} className="px-5 pb-4 text-base text-muted">
              {it.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
