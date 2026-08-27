"use client";

import * as React from "react";

import { cn } from "@project-docs-foundry/ui/lib/utils";

import type { TocItem } from "../types/toc";

export interface DocsTocProps {
  /**
   * The table of contents data.
   */
  toc: TocItem[];

  /**
   * The label for the table of contents.
   * @default "On This Page"
   */
  label?: string;

  /**
   * The class name for the component.
   */
  className?: string;
}

/**
 * The Table of Contents component.
 * Displays headings on the current page and highlights the active one.
 *
 * @example
 * ```tsx
 * <DocsToc
 *   toc={[{ title: "Introduction", url: "#introduction", depth: 2 }]}
 *   label="Contents"
 * />
 * ```
 */
export function DocsToc({ toc, className, label = "On This Page" }: DocsTocProps) {
  const itemIds = React.useMemo(() => toc.map((item) => item.url.replace("#", "")), [toc]);
  const activeHeading = useActiveItem(itemIds);

  if (!toc?.length) {
    return null;
  }

  return (
    <div className={cn("z-10 flex flex-col gap-1 py-2 ps-6 pe-4 text-sm", className)}>
      <p className="flex h-7 items-center font-medium text-xs">{label}</p>
      <div className="relative ms-3.5 flex flex-col gap-0.5 before:absolute before:inset-y-0 before:-left-3.25 before:w-px before:bg-border">
        {toc.map((item) => (
          <a
            className="relative py-1 text-[.8125rem] text-sidebar-foreground leading-4.5 no-underline transition-colors before:absolute before:inset-y-px before:-left-3.25 before:w-px before:rounded-full hover:bg-transparent hover:text-foreground data-[active=true]:bg-transparent data-[depth=3]:ps-3.5 data-[depth=4]:ps-5.5 data-[active=true]:text-foreground data-[active=true]:before:w-0.5 data-[active=true]:before:bg-primary"
            data-active={item.url === `#${activeHeading}`}
            data-depth={item.depth}
            href={item.url}
            key={item.url}
          >
            {item.title}
          </a>
        ))}
      </div>
    </div>
  );
}

function useActiveItem(itemIds: string[]) {
  const [activeId, setActiveId] = React.useState<string | null>(null);

  React.useEffect(() => {
    // Default to first item on mount if nothing is active yet
    if (!activeId && itemIds?.length) {
      setActiveId(itemIds[0] ?? null);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "0% 0% -80% 0%" },
    );

    for (const id of itemIds ?? []) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => {
      for (const id of itemIds ?? []) {
        const element = document.getElementById(id);
        if (element) {
          observer.unobserve(element);
        }
      }
    };
  }, [itemIds, activeId]);

  return activeId;
}
