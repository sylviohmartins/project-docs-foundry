"use client";

import { Check, Clipboard, Monitor } from "lucide-react";
import * as React from "react";

import { Button } from "@project-docs-foundry/ui/components/button";
import { ScrollArea } from "@project-docs-foundry/ui/components/scroll-area";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@project-docs-foundry/ui/components/tabs";
import { Tooltip, TooltipPopup, TooltipTrigger } from "@project-docs-foundry/ui/components/tooltip";
import { useCopyToClipboard } from "@project-docs-foundry/ui/hooks/use-copy-to-clipboard";

import { useConfig } from "../hooks/use-config";
import type { PackageManager } from "../types/package-manager";

export interface DocsCodeBlockProps extends React.ComponentProps<"pre"> {
  __npm__?: string;
  __yarn__?: string;
  __pnpm__?: string;
  __bun__?: string;

  /**
   * The label text to display on the copy button tooltip.
   * @default "Copy to Clipboard"
   */
  label?: string;

  /**
   * The label text to display when content is copied.
   * @default "Copied"
   */
  successLabel?: string;
}

/**
 * A code block component that displays commands for multiple package managers (npm, yarn, pnpm, bun).
 * It persists the selected package manager user preference.
 *
 * @example
 * ```tsx
 * <DocsCodeBlock
 *   __npm__="npm install foo"
 *   __yarn__="yarn add foo"
 *   __pnpm__="pnpm add foo"
 *   __bun__="bun add foo"
 * />
 * ```
 */
export function DocsCodeBlock({
  __npm__,
  __yarn__,
  __pnpm__,
  __bun__,
  label = "Copy to Clipboard",
  successLabel = "Copied",
}: DocsCodeBlockProps) {
  const [config, setConfig] = useConfig();
  const { isCopied, copyToClipboard } = useCopyToClipboard();

  const packageManager = config.packageManager || "pnpm";
  const tabs = React.useMemo(() => {
    return {
      bun: __bun__,
      npm: __npm__,
      pnpm: __pnpm__,
      yarn: __yarn__,
    };
  }, [__npm__, __pnpm__, __yarn__, __bun__]);

  const copyCommand = React.useCallback(() => {
    // Cast packageManager to ensure it matches the keys of tabs
    const command = tabs[packageManager as keyof typeof tabs];

    if (!command) {
      return;
    }

    copyToClipboard(command);
  }, [packageManager, tabs, copyToClipboard]);

  return (
    <div className="relative overflow-hidden rounded-lg border bg-background">
      <Tabs
        className="gap-0"
        onValueChange={(value) => {
          setConfig({
            ...config,
            packageManager: value as PackageManager,
          });
        }}
        value={packageManager}
      >
        <div className="flex items-center gap-2 border-border/64 border-b px-4 py-1 font-mono">
          <Monitor className="size-3.5 text-muted-foreground" />
          <TabsList className="bg-transparent p-0 *:data-[slot=tab-indicator]:rounded-lg *:data-[slot=tab-indicator]:bg-accent *:data-[slot=tab-indicator]:shadow-none">
            {Object.entries(tabs).map(([key]) => {
              return (
                <TabsTab className="rounded-lg" key={key} value={key}>
                  {key}
                </TabsTab>
              );
            })}
          </TabsList>
        </div>
        <ScrollArea className="**:data-[slot=scroll-area-scrollbar]:data-[orientation=horizontal]:mx-2 **:data-[slot=scroll-area-scrollbar]:data-[orientation=vertical]:my-2">
          {Object.entries(tabs).map(([key, value]) => {
            return (
              <TabsPanel className="mt-0 w-max px-4 py-3.5" key={key} value={key}>
                <pre>
                  <code
                    className="relative font-mono text-[.8125rem] leading-none"
                    data-language="bash"
                  >
                    {value}
                  </code>
                </pre>
              </TabsPanel>
            );
          })}
        </ScrollArea>
      </Tabs>
      <Tooltip>
        <TooltipTrigger
          render={
            <Button
              className="absolute top-1.5 right-1.5 z-3 size-9 opacity-70 hover:opacity-100 focus-visible:opacity-100 sm:size-8"
              data-slot="copy-button"
              onClick={copyCommand}
              size="icon"
              variant="ghost"
            >
              <span className="sr-only">{label}</span>
              {isCopied ? (
                <Check className="h-3 w-3 text-emerald-500" />
              ) : (
                <Clipboard className="h-3 w-3" />
              )}
            </Button>
          }
        />
        <TooltipPopup>{isCopied ? successLabel : label}</TooltipPopup>
      </Tooltip>
    </div>
  );
}
