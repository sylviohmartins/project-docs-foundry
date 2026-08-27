"use client";

import type * as PageTree from "fumadocs-core/page-tree";
import { Github } from "lucide-react";
import Link from "next/link";

import { Button } from "@project-docs-foundry/ui/components/button";
import { Separator } from "@project-docs-foundry/ui/components/separator";
import { ModeSwitcher } from "@project-docs-foundry/ui/shared/mode-switcher";

import { DocsCommandMenu } from "./docs-command-menu";
import { DocsMainNav } from "./docs-main-nav";
import { DocsMobileNav } from "./docs-mobile-nav";

export interface DocsHeaderProps {
  brand: string;
  homeHref?: string;
  navItems: { href: string; label: string }[];
  tree: PageTree.Root;
  repositoryUrl?: string;
  newPages?: string[];
}

export function DocsHeader({
  brand,
  homeHref = "/docs",
  navItems,
  tree,
  repositoryUrl,
  newPages,
}: DocsHeaderProps) {
  return (
    <header className="sticky top-0 z-40 w-full bg-sidebar/80 backdrop-blur-sm before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-border/64">
      <div className="container relative flex h-(--header-height) w-full items-center justify-between gap-2 px-4 sm:px-6">
        <DocsMobileNav
          className="flex lg:hidden"
          items={navItems}
          newPages={newPages}
          tree={tree}
        />
        <Link
          aria-label={`${brand} home`}
          className="-mt-0.5 shrink-0 font-heading text-2xl sm:text-[1.625em]"
          href={homeHref}
        >
          {brand}
        </Link>
        <div className="ms-auto flex items-center gap-2 md:flex-1 md:justify-end">
          <DocsMainNav className="hidden lg:flex" items={navItems} />
          <div className="mx-2 hidden w-full flex-1 md:flex md:w-auto md:flex-none">
            <DocsCommandMenu tree={tree} />
          </div>
          <Separator className="h-5 max-md:hidden" orientation="vertical" />
          <ModeSwitcher />
          {repositoryUrl ? (
            <Button
              className="relative shadow-none"
              render={
                <Link href={repositoryUrl} rel="noreferrer" target="_blank">
                  <Github className="size-4" />
                  <span className="sr-only">Open GitHub repository</span>
                </Link>
              }
              variant="ghost"
            />
          ) : null}
        </div>
      </div>
    </header>
  );
}
