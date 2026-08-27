"use client";

import { Menu09Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type { VariantProps } from "class-variance-authority";
import type * as PageTree from "fumadocs-core/page-tree";
import Link, { type LinkProps } from "next/link";
import { useRouter } from "next/navigation";
import * as React from "react";

import { Badge, type badgeVariants } from "@project-docs-foundry/ui/components/badge";
import { Button } from "@project-docs-foundry/ui/components/button";
import { Sheet, SheetPopup, SheetTrigger } from "@project-docs-foundry/ui/components/sheet";
import { cn } from "@project-docs-foundry/ui/lib/utils";

export interface DocsMobileNavProps {
  /**
   * The page tree structure for navigation.
   */
  tree: PageTree.Root;

  /**
   * The navigation items to display in the menu.
   */
  items: { href: string; label: string }[];

  /**
   * Optional class name for the trigger button.
   */
  className?: string;

  /**
   * List of paths that should display the "New" badge.
   */
  newPages?: string[];

  /**
   * The label text for the new badge.
   * @default "New"
   */
  badgeLabel?: string;

  /**
   * The variant for the new badge.
   * @default "info"
   */
  badgeVariant?: VariantProps<typeof badgeVariants>["variant"];

  /**
   * The accessible label for the toggle button.
   * @default "Toggle Menu"
   */
  toggleMenuLabel?: string;

  /**
   * The label for the home link.
   * @default "Home"
   */
  homeLabel?: string;

  /**
   * The heading label for the menu section.
   * @default "Menu"
   */
  menuLabel?: string;
}

/**
 * The mobile navigation component for documentation sites.
 * Uses a Sheet to display navigation links and page tree on small screens.
 *
 * @example
 * ```tsx
 * const items = [{ href: '/docs', label: 'Docs' }]
 *
 * <DocsMobileNav
 *   items={items}
 *   tree={pageTree}
 *   newPages={['/docs/new-feature']}
 *   badgeLabel="New"
 *   badgeVariant="info"
 * />
 * ```
 */
export function DocsMobileNav({
  tree,
  items,
  className,
  newPages = [],
  badgeLabel = "New",
  badgeVariant = "info",
  toggleMenuLabel = "Toggle Menu",
  homeLabel = "Home",
  menuLabel = "Menu",
}: DocsMobileNavProps) {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet onOpenChange={setOpen} open={open}>
      <SheetTrigger
        render={
          <Button className={cn("relative -ms-1.5 size-8", className)} size="icon" variant="ghost">
            <HugeiconsIcon className="size-5" icon={Menu09Icon} strokeWidth={2} />
            <span className="sr-only">{toggleMenuLabel}</span>
          </Button>
        }
      />
      <SheetPopup side="left">
        <div className="flex flex-col gap-12 overflow-auto p-6 pt-8">
          <div className="flex flex-col gap-3">
            <div className="font-medium text-sm">{menuLabel}</div>
            <div className="flex flex-col gap-1">
              <MobileLink href="/" onOpenChange={setOpen}>
                {homeLabel}
              </MobileLink>
              {items.map((item) => (
                <MobileLink href={item.href} key={item.label} onOpenChange={setOpen}>
                  {item.label}
                </MobileLink>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-8">
            {tree?.children?.map((group) => {
              if (group.type === "folder") {
                return (
                  <div className="flex flex-col gap-3" key={String(group.$id || group.name)}>
                    <div className="font-medium text-sm">{group.name}</div>
                    <div className="flex flex-col gap-0.5">
                      {group.children.map((item) => {
                        if (item.type === "page") {
                          return (
                            <MobileLink href={item.url} key={item.url} onOpenChange={setOpen}>
                              {item.name}
                              {newPages.length > 0 && newPages.includes(item.url as never) && (
                                <Badge variant={badgeVariant}>{badgeLabel}</Badge>
                              )}
                            </MobileLink>
                          );
                        }
                        return null;
                      })}
                    </div>
                  </div>
                );
              }
              return null;
            })}
          </div>
        </div>
      </SheetPopup>
    </Sheet>
  );
}

function MobileLink({
  href,
  onOpenChange,
  className,
  children,
  ...props
}: React.PropsWithChildren<
  LinkProps & {
    onOpenChange?: (open: boolean) => void;
    className?: string;
  }
>) {
  const router = useRouter();
  return (
    <Link
      className={cn("flex items-center gap-2 py-1.5 text-muted-foreground", className)}
      href={href}
      onClick={() => {
        router.push(href.toString());
        onOpenChange?.(false);
      }}
      {...props}
    >
      {children}
    </Link>
  );
}
