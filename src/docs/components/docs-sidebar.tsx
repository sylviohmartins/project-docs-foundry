"use client";

import type { VariantProps } from "class-variance-authority";
import type * as PageTree from "fumadocs-core/page-tree";
import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type * as React from "react";

import { Badge, type badgeVariants } from "@project-docs-foundry/ui/components/badge";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@project-docs-foundry/ui/components/collapsible";
import {
  Sidebar,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@project-docs-foundry/ui/components/sidebar";

export interface DocsSidebarProps extends React.ComponentProps<typeof Sidebar> {
  /**
   * The page tree structure for navigation.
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
}

/**
 * The sidebar navigation component.
 * Displays the page tree structure with collapsible groups.
 *
 * @example
 * ```tsx
 * import type { PropsWithChildren } from "react"
 *
 * import { DocsSidebar } from "@/components/docs-sidebar"
 * import { source } from "@/lib/source"
 *
 * export default function Layout({ children }: PropsWithChildren) {
 *   const tree = source.pageTree
 *
 *   return (
 *     <DocsSidebar
 *       tree={tree}
 *       newPages={["/docs/components/button", "/docs/components/input"]}
 *       badgeLabel="Beta"
 *       badgeVariant="warning"
 *     />
 *   )
 * }
 * ```
 */
export function DocsSidebar({
  tree,
  newPages = [],
  badgeLabel = "New",
  badgeVariant = "info",
  ...props
}: DocsSidebarProps) {
  const pathname = usePathname();

  // Find the active module in the tree based on the pathname
  const activeModule = pathname.split("/")[2]; // /docs/[module]/...
  const moduleNode = tree.children.find(
    (item) =>
      (item.type === "page" && item.url === `/docs/${activeModule}`) ||
      (typeof item.name === "string" && item.name.toLowerCase() === activeModule),
  ) as PageTree.Folder | undefined;

  // If found and it's a folder, use its children as the sidebar root
  const sidebarItems =
    moduleNode && moduleNode.type === "folder" ? moduleNode.children : tree.children;

  return (
    <Sidebar
      className="sticky top-(--header-height) z-30 hidden h-[calc(100svh-var(--header-height))] bg-transparent lg:flex"
      collapsible="none"
      {...props}
    >
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-4 py-2 [scrollbar-color:color-mix(in_oklab,var(--sidebar-foreground)_24%,transparent)_transparent] [scrollbar-gutter:stable] [scrollbar-width:thin] [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-sidebar-foreground/20 hover:[&::-webkit-scrollbar-thumb]:bg-sidebar-foreground/32 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar]:w-2">
        <div className="h-(--top-spacing) shrink-0" />
        {sidebarItems.map((item) => {
          if (item.type === "folder") {
            return (
              <SidebarGroup className="gap-1" key={String(item.name)}>
                <SidebarGroupLabel className="h-7 px-0 text-sidebar-accent-foreground">
                  {item.name}
                </SidebarGroupLabel>
                <SidebarGroupContent>
                  <SidebarMenu className="gap-0.5">
                    {item.children.map((child) => {
                      if (child.type === "page") {
                        return (
                          <DocsSidebarItem
                            badgeLabel={badgeLabel}
                            badgeVariant={badgeVariant}
                            item={child as PageTree.Item}
                            key={child.url}
                            newPages={newPages}
                            pathname={pathname}
                          />
                        );
                      }

                      if (child.type === "folder") {
                        return (
                          <DocsSidebarFolder
                            badgeLabel={badgeLabel}
                            badgeVariant={badgeVariant}
                            item={child as PageTree.Folder}
                            key={String(child.name)}
                            newPages={newPages}
                            pathname={pathname}
                          />
                        );
                      }

                      return null;
                    })}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            );
          }

          if (item.type === "page") {
            return (
              <SidebarGroup className="gap-1 py-0" key={item.url}>
                <SidebarGroupContent>
                  <SidebarMenu className="gap-0.5">
                    <DocsSidebarItem
                      badgeLabel={badgeLabel}
                      badgeVariant={badgeVariant}
                      item={item as PageTree.Item}
                      newPages={newPages}
                      pathname={pathname}
                    />
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            );
          }

          return null;
        })}
      </div>
    </Sidebar>
  );
}

interface DocsSidebarItemProps {
  item: PageTree.Item;
  pathname: string;
  newPages: string[];
  badgeLabel: string;
  badgeVariant?: VariantProps<typeof badgeVariants>["variant"];
}

function DocsSidebarItem({
  item,
  pathname,
  newPages,
  badgeLabel,
  badgeVariant,
}: DocsSidebarItemProps) {
  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        className="ps-3.5 hover:bg-transparent active:bg-transparent"
        isActive={item.url === pathname}
        render={<Link href={item.url} />}
      >
        {item.name}
        {newPages.length > 0 && newPages.includes(item.url) && (
          <Badge variant={badgeVariant}>{badgeLabel}</Badge>
        )}
      </SidebarMenuButton>
    </SidebarMenuItem>
  );
}

interface DocsSidebarFolderProps {
  item: PageTree.Folder;
  pathname: string;
  newPages: string[];
  badgeLabel: string;
  badgeVariant?: VariantProps<typeof badgeVariants>["variant"];
}

function DocsSidebarFolder({
  item,
  pathname,
  newPages,
  badgeLabel,
  badgeVariant,
}: DocsSidebarFolderProps) {
  const folderUrl = (item as unknown as { url?: string }).url;

  return (
    <Collapsible
      className="group/collapsible"
      defaultOpen={
        Boolean(folderUrl && pathname.startsWith(folderUrl)) ||
        item.children.some((child) =>
          child.type === "page" ? (child as PageTree.Item).url === pathname : false,
        )
      }
    >
      <SidebarMenuItem>
        <SidebarMenuButton
          className="ps-3.5 font-medium hover:bg-transparent active:bg-transparent"
          render={<CollapsibleTrigger />}
        >
          {item.name}
          <ChevronRight className="ml-auto transition-transform duration-200 group-data-[state=open]/collapsible:rotate-90" />
        </SidebarMenuButton>
        <CollapsibleContent>
          <SidebarMenuSub>
            {item.children.map((subChild) => {
              if (subChild.type === "page") {
                return (
                  <SidebarMenuSubItem key={subChild.url}>
                    <SidebarMenuSubButton
                      isActive={subChild.url === pathname}
                      render={<Link href={subChild.url} />}
                    >
                      {subChild.name}
                      {newPages.length > 0 && newPages.includes(subChild.url) && (
                        <Badge variant={badgeVariant}>{badgeLabel}</Badge>
                      )}
                    </SidebarMenuSubButton>
                  </SidebarMenuSubItem>
                );
              }
              return null;
            })}
          </SidebarMenuSub>
        </CollapsibleContent>
      </SidebarMenuItem>
    </Collapsible>
  );
}
