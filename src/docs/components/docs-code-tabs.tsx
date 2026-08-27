"use client";

import * as React from "react";

import { Tabs } from "@project-docs-foundry/ui/components/tabs";

import { useConfig } from "../hooks/use-config";
import type { InstallationType } from "../types/installation-type";

export interface DocsCodeTabsProps extends React.ComponentProps<typeof Tabs> {}

/**
 * A specialized Tabs component for switching between installation methods (e.g., "Package", "CLI", or "Manual").
 * It synchronizes the selection state with the global `config.installationType` preference.
 *
 * @example
 * ```tsx
 * <DocsCodeTabs>
 *   <TabsList>
 *     <TabsTrigger value="package">Package</TabsTrigger>
 *     <TabsTrigger value="cli">CLI</TabsTrigger>
 *     <TabsTrigger value="manual">Manual</TabsTrigger>
 *   </TabsList>
 *   <TabsContent value="cli">
 *     <pre>npm install ...</pre>
 *   </TabsContent>
 *   <TabsContent value="manual">
 *     <pre>Copy the code...</pre>
 *   </TabsContent>
 * </DocsCodeTabs>
 * ```
 */
export function DocsCodeTabs({ children, ...props }: DocsCodeTabsProps) {
  const [config, setConfig] = useConfig();

  const installationType = React.useMemo(() => {
    return config.installationType || "package";
  }, [config]);

  return (
    <Tabs
      className="relative mt-6 w-full"
      onValueChange={(value) =>
        setConfig({ ...config, installationType: value as InstallationType })
      }
      value={installationType}
      {...props}
    >
      {children}
    </Tabs>
  );
}
