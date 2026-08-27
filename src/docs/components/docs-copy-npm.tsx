"use client";

import { Tick02Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type * as React from "react";

import { Button } from "@project-docs-foundry/ui/components/button";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@project-docs-foundry/ui/components/tooltip";
import { useCopyToClipboard } from "@project-docs-foundry/ui/hooks/use-copy-to-clipboard";
import { cn } from "@project-docs-foundry/ui/lib/utils";
import { Icons } from "@project-docs-foundry/ui/shared/icons";

export interface DocsCopyNpmProps extends React.ComponentProps<typeof Button> {
  /**
   * The value to copy to the clipboard.
   */
  value: string;

  /**
   * The tooltip label when not copied.
   * @default "Copy"
   */
  label?: string;

  /**
   * The tooltip label when copied.
   * @default "Copied"
   */
  successLabel?: string;

  /**
   * Optional custom icon to display (replaces the default MCP icon).
   */
  icon?: React.ElementType;
}

/**
 * A button to copy npm/registry commands or other text to the clipboard.
 * Typically used for "npx ..." or installation commands.
 *
 * @example
 * ```tsx
 * <DocsCopyNpm value="npm install example-package" />
 * ```
 */
export function DocsCopyNpm({
  value,
  className,
  variant = "ghost",
  label = "Copy",
  successLabel = "Copied",
  icon: Icon = Icons.mcp,
  ...props
}: DocsCopyNpmProps) {
  const { isCopied, copyToClipboard } = useCopyToClipboard();

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            className={cn(className)}
            data-slot="copy-button"
            onClick={() => copyToClipboard(value)}
            size="icon-sm"
            variant={variant}
            {...props}
          >
            <span className="sr-only">{label}</span>
            {isCopied ? (
              <HugeiconsIcon className="size-3.5" icon={Tick02Icon} strokeWidth={2} />
            ) : (
              <Icon />
            )}
          </Button>
        }
      />
      <TooltipPopup>{isCopied ? successLabel : label}</TooltipPopup>
    </Tooltip>
  );
}
