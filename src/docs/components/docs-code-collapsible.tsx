"use client";

import * as React from "react";

import { Button } from "@project-docs-foundry/ui/components/button";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "@project-docs-foundry/ui/components/collapsible";
import { Separator } from "@project-docs-foundry/ui/components/separator";
import { cn } from "@project-docs-foundry/ui/lib/utils";

export type DocsCodeCollapsibleProps = React.ComponentProps<typeof Collapsible> & {
  className?: string;

  /**
   * Label for the expand button.
   * @default "Expand"
   */
  expandLabel?: string;

  /**
   * Label for the collapse button.
   * @default "Collapse"
   */
  collapseLabel?: string;
};

/**
 * A collapsible wrapper for long code blocks or content sections.
 * Automatically handles the expanded/collapsed state and provides a trigger button.
 *
 * @example
 * ```tsx
 * <DocsCodeCollapsible expandLabel="Show full code" collapseLabel="Show less">
 *   <pre>
 *     <code>const foo = "bar";</code>
 *   </pre>
 * </DocsCodeCollapsible>
 * ```
 */
export function DocsCodeCollapsible({
  className,
  children,
  expandLabel = "Expand",
  collapseLabel = "Collapse",
  ...props
}: DocsCodeCollapsibleProps) {
  const [isOpened, setIsOpened] = React.useState(false);

  return (
    <Collapsible
      className={cn("group/collapsible relative md:-mx-1", className)}
      onOpenChange={setIsOpened}
      open={isOpened}
      {...props}
    >
      <div className="absolute top-1.5 right-10 z-10 flex items-center">
        <CollapsibleTrigger
          render={
            <Button className="text-muted-foreground" variant="ghost">
              {isOpened ? collapseLabel : expandLabel}
            </Button>
          }
        />
        <Separator className="mx-1.5 h-5" orientation="vertical" />
      </div>
      <CollapsiblePanel
        className="[&>figure]:md:!mx-0 relative mt-6 h-full overflow-hidden data-closed:max-h-64 [&>figure]:mt-0"
        hidden={false}
        keepMounted
      >
        {children}
      </CollapsiblePanel>
      <CollapsibleTrigger className="absolute inset-x-0 -bottom-2 flex h-20 cursor-pointer items-center justify-center rounded-b-lg bg-gradient-to-b from-transparent via-50% via-background to-background font-medium text-muted-foreground text-sm transition-colors hover:text-foreground group-data-open/collapsible:hidden">
        {isOpened ? collapseLabel : expandLabel}
      </CollapsibleTrigger>
    </Collapsible>
  );
}
