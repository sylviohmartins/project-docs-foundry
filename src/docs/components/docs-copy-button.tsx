"use client";

import { Check, Clipboard } from "lucide-react";
import type * as React from "react";

import { Button } from "@project-docs-foundry/ui/components/button";
import { useCopyToClipboard } from "@project-docs-foundry/ui/hooks/use-copy-to-clipboard";

export interface DocsCopyButtonProps extends React.ComponentProps<typeof Button> {
  /**
   * The text content (usually markdown) to be copied to the clipboard.
   */
  content: string;

  /**
   * The label text to display on the button.
   * @default "Copy Markdown"
   */
  label?: string;

  /**
   * The label text to display when content is copied.
   * @default "Copied"
   */
  successLabel?: string;
}

/**
 * A button component that copies text content (usually markdown) to the clipboard.
 * Uses the `useCopyToClipboard` hook for state management.
 *
 * @example
 * ```tsx
 * <DocsCopyButton content="# Hello World" />
 * ```
 */
export function DocsCopyButton({
  content,
  className,
  label = "Copy Markdown",
  successLabel = "Copied",
  ...props
}: DocsCopyButtonProps) {
  const { copyToClipboard, isCopied } = useCopyToClipboard();

  return (
    <Button
      className={className}
      onClick={() => copyToClipboard(content)}
      size="xs"
      variant="outline"
      {...props}
    >
      {isCopied ? (
        <Check className="h-3 w-3 text-emerald-500" />
      ) : (
        <Clipboard className="h-3 w-3" />
      )}
      {isCopied ? successLabel : label}
    </Button>
  );
}
