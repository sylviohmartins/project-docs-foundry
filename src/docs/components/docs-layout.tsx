import type { VariantProps } from "class-variance-authority";
import type * as PageTree from "fumadocs-core/page-tree";
import type { PropsWithChildren } from "react";

import type { badgeVariants } from "@project-docs-foundry/ui/components/badge";
import { SidebarProvider } from "@project-docs-foundry/ui/components/sidebar";

import { DocsSidebar } from "./docs-sidebar";

export type DocsLayoutProps = PropsWithChildren<{
  /**
   * The page tree structure for navigation, passed to the sidebar.
   */
  tree: PageTree.Root;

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
}>;

/**
 * The main layout for documentation pages.
 * Includes the Sidebar and main content area managed by SidebarProvider.
 *
 * @example
 * ```tsx
 * import type { PropsWithChildren } from "react"
 *
 * import { DocsLayout } from "@/components/docs-layout"
 *
 * const pageTree = {
 *   name: "Docs",
 *   children: [
 *     {
 *       type: "folder",
 *       name: "Getting Started",
 *       children: [
 *         { type: "page", name: "Introduction", url: "/docs" },
 *         { type: "page", name: "Installation", url: "/docs/installation" }
 *       ]
 *     }
 *   ]
 * }
 *
 * export default function Layout({ children }: PropsWithChildren) {
 *   return (
 *     <DocsLayout tree={pageTree} newPages={["/docs/installation"]} badgeLabel="Updated">
 *       {children}
 *     </DocsLayout>
 *   )
 * }
 * ```
 */
export function DocsLayout({
  children,
  tree,
  newPages,
  badgeLabel,
  badgeVariant,
}: DocsLayoutProps) {
  return (
    <main className="flex flex-1 flex-col">
      <SidebarProvider className="container min-h-min flex-1 items-start px-0 [--sidebar-width:220px] [--top-spacing:0] lg:grid lg:grid-cols-[var(--sidebar-width)_minmax(0,1fr)] lg:[--sidebar-width:240px] lg:[--top-spacing:calc(var(--spacing)*4)]">
        <DocsSidebar
          badgeLabel={badgeLabel}
          badgeVariant={badgeVariant}
          newPages={newPages}
          tree={tree}
        />
        <div className="h-full w-full">{children}</div>
      </SidebarProvider>
    </main>
  );
}
