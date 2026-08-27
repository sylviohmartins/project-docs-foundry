"use client";

import { Search01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import type * as PageTree from "fumadocs-core/page-tree";
import Link from "next/link";
import * as React from "react";

import { Button } from "@project-docs-foundry/ui/components/button";
import {
  Command,
  CommandCollection,
  CommandDialog,
  CommandDialogPopup,
  CommandDialogTrigger,
  CommandEmpty,
  CommandGroup,
  CommandGroupLabel,
  CommandInput,
  CommandItem,
  CommandList,
  CommandPanel,
} from "@project-docs-foundry/ui/components/command";
import { Kbd, KbdGroup } from "@project-docs-foundry/ui/components/kbd";

import { useIsMac } from "../hooks/use-is-mac";

type SearchItem = { label: string; url: string; group: string };

export interface DocsCommandMenuProps {
  tree: PageTree.Root;
  placeholder?: string;
}

function flattenTree(tree: PageTree.Root): SearchItem[] {
  const items: SearchItem[] = [];

  function visit(nodes: PageTree.Item[], group = "Documentation") {
    for (const node of nodes) {
      if (node.type === "page") {
        items.push({ label: String(node.name), url: node.url, group });
      } else if (node.type === "folder") {
        visit(node.children, String(node.name));
      }
    }
  }

  visit(tree.children ?? []);
  return items;
}

export function DocsCommandMenu({
  tree,
  placeholder = "Search documentation…",
}: DocsCommandMenuProps) {
  const isMac = useIsMac();
  const [open, setOpen] = React.useState(false);
  const items = React.useMemo(() => flattenTree(tree), [tree]);
  const groups = React.useMemo(() => {
    const result = new Map<string, SearchItem[]>();
    for (const item of items) {
      const group = result.get(item.group) ?? [];
      group.push(item);
      result.set(item.group, group);
    }
    return [...result.entries()];
  }, [items]);

  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() === "k" && (event.metaKey || event.ctrlKey)) {
        event.preventDefault();
        setOpen((value) => !value);
      }
    }
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <CommandDialog onOpenChange={setOpen} open={open}>
      <CommandDialogTrigger
        render={
          <Button
            className="relative h-8 w-full justify-start rounded-lg bg-background px-2.5 font-normal text-muted-foreground shadow-none sm:pe-12 md:w-56 lg:w-64"
            variant="outline"
          >
            <HugeiconsIcon className="size-4" icon={Search01Icon} strokeWidth={2} />
            <span className="hidden sm:inline">Search docs...</span>
            <KbdGroup className="absolute top-1/2 right-1.5 -translate-y-1/2 max-sm:hidden">
              <Kbd>{isMac ? "⌘" : "Ctrl"}</Kbd>
              <Kbd>K</Kbd>
            </KbdGroup>
          </Button>
        }
      />
      <CommandDialogPopup>
        <Command>
          <CommandInput placeholder={placeholder} />
          <CommandPanel>
            <CommandEmpty>No results found.</CommandEmpty>
            <CommandList>
              <CommandCollection>
                {groups.map(([group, groupItems]) => (
                  <CommandGroup key={group}>
                    <CommandGroupLabel>{group}</CommandGroupLabel>
                    {groupItems.map((item) => (
                      <CommandItem
                        key={item.url}
                        render={
                          <Link href={item.url} onClick={() => setOpen(false)}>
                            {item.label}
                          </Link>
                        }
                        value={`${group} ${item.label}`}
                      />
                    ))}
                  </CommandGroup>
                ))}
              </CommandCollection>
            </CommandList>
          </CommandPanel>
        </Command>
      </CommandDialogPopup>
    </CommandDialog>
  );
}
