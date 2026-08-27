import type * as React from "react";
import { cn } from "@project-docs-foundry/ui/lib/utils";

export function Card({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("relative flex flex-col rounded-2xl border bg-card text-card-foreground shadow-xs/5", className)} data-slot="card" {...props} />;
}
export function CardFrame({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("relative flex flex-col rounded-2xl border bg-background text-card-foreground shadow-xs/5 before:pointer-events-none before:absolute before:inset-0 before:rounded-[calc(var(--radius-2xl)-1px)] before:bg-muted/72", className)} data-slot="card-frame" {...props} />;
}
export function CardPanel({ className, ...props }: React.ComponentProps<"div">) {
  return <div className={cn("flex-1 p-6", className)} data-slot="card-panel" {...props} />;
}
