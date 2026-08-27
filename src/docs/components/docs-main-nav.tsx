"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { Button } from "@project-docs-foundry/ui/components/button";
import { cn } from "@project-docs-foundry/ui/lib/utils";

export interface DocsMainNavProps extends React.ComponentProps<"nav"> {
  /**
   * The navigation items to display.
   */
  items: { href: string; label: string }[];
}

/**
 * The desktop main navigation component for documentation sites.
 *
 * @example
 * ```tsx
 * const items = [
 *   { href: "/docs", label: "Documentation" },
 *   { href: "/blog", label: "Blog" },
 * ]
 *
 * <DocsMainNav items={items} />
 * ```
 */
export function DocsMainNav({ items, className, ...props }: DocsMainNavProps) {
  const pathname = usePathname();

  return (
    <nav className={cn("items-center gap-2", className)} {...props}>
      {items.map((item) => (
        <Button
          data-pressed={pathname.includes(item.href) || undefined}
          key={item.href}
          render={
            <Link className={cn(pathname.includes(item.href) && "text-primary")} href={item.href} />
          }
          variant="ghost"
        >
          {item.label}
        </Button>
      ))}
    </nav>
  );
}
