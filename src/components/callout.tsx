import type * as React from "react";
import { cn } from "@project-docs-foundry/ui/lib/utils";

export function Callout({ className, title, children }: React.PropsWithChildren<{ className?: string; title?: string }>) {
  return <div className={cn("my-6 rounded-xl border bg-muted/24 p-4", className)}>{title ? <p className="mb-1 font-medium text-foreground">{title}</p> : null}<div className="text-muted-foreground">{children}</div></div>;
}
