import Image from "next/image";
import Link from "next/link";
import type * as React from "react";

import { DocsCodeBlock } from "@project-docs-foundry/docs/components/docs-code-block";
import { DocsCodeCollapsible } from "@project-docs-foundry/docs/components/docs-code-collapsible";
import { DocsCodeTabs } from "@project-docs-foundry/docs/components/docs-code-tabs";
import { ScrollArea } from "@project-docs-foundry/ui/components/scroll-area";
import { Tabs, TabsList, TabsPanel, TabsTab } from "@project-docs-foundry/ui/components/tabs";
import { CopyButton } from "@project-docs-foundry/ui/shared/copy-button";
import { getIconForLanguageExtension } from "@project-docs-foundry/ui/shared/icons";
import { cn } from "@project-docs-foundry/ui/lib/utils";
import { Callout } from "@/src/components/callout";
import { Mermaid } from "@/src/components/mermaid";

export const mdxComponents = {
  Callout,
  Mermaid,
  Tabs,
  TabsList,
  TabsPanel,
  TabsTab,
  DocsCodeCollapsible,
  DocsCodeTabs,
  a: ({ className, ...props }: React.ComponentProps<"a">) => (
    <a className={cn("font-medium text-foreground underline underline-offset-4", className)} {...props} />
  ),
  blockquote: ({ className, ...props }: React.ComponentProps<"blockquote">) => (
    <blockquote className={cn("mt-6 border-l-2 ps-6 italic", className)} {...props} />
  ),
  code: ({ className, __raw__, __src__, __npm__, __yarn__, __pnpm__, __bun__, ...props }: React.ComponentProps<"code"> & {
    __raw__?: string; __src__?: string; __npm__?: string; __yarn__?: string; __pnpm__?: string; __bun__?: string;
  }) => {
    if (typeof props.children === "string") {
      return <code className={cn("relative rounded-md bg-muted px-[0.3rem] py-[0.2rem] font-mono text-[.8125rem] text-muted-foreground outline-none", className)} {...props} />;
    }
    if (__npm__ && __yarn__ && __pnpm__ && __bun__) {
      return <DocsCodeBlock __bun__={__bun__} __npm__={__npm__} __pnpm__={__pnpm__} __yarn__={__yarn__} />;
    }
    return <>{__raw__ ? <CopyButton src={__src__} value={__raw__} /> : null}<code {...props} /></>;
  },
  figcaption: ({ className, children, ...props }: React.ComponentProps<"figcaption">) => {
    const iconExtension = "data-language" in props && typeof props["data-language"] === "string"
      ? getIconForLanguageExtension(props["data-language"])
      : null;
    return <figcaption className={cn("flex items-center gap-2 text-[.8125rem] text-code-foreground [&_svg]:size-4.5 [&_svg]:opacity-70", className)} {...props}>{iconExtension}{children}</figcaption>;
  },
  h1: ({ className, ...props }: React.ComponentProps<"h1">) => <h1 className={cn("mt-2 scroll-m-20 font-heading font-semibold text-3xl", className)} {...props} />,
  h2: ({ className, children, ...props }: React.ComponentProps<"h2">) => {
    const id = (props as { id?: string }).id || children?.toString().replace(/ /g, "-").replace(/'/g, "").replace(/\?/g, "").toLowerCase();
    return <h2 {...props} className={cn("mt-12 scroll-m-20 font-heading font-semibold text-2xl first:mt-0 lg:mt-16", className)} id={id}><a className="no-underline underline-offset-4 hover:underline" href={`#${id}`}>{children}</a></h2>;
  },
  h3: ({ className, children, ...props }: React.ComponentProps<"h3">) => {
    const id = (props as { id?: string }).id || children?.toString().replace(/ /g, "-").replace(/'/g, "").replace(/\?/g, "").toLowerCase();
    return <h3 {...props} className={cn("mt-8 scroll-m-20 font-semibold text-lg", className)} id={id}><a className="no-underline underline-offset-4 hover:underline" href={`#${id}`}>{children}</a></h3>;
  },
  h4: ({ className, ...props }: React.ComponentProps<"h4">) => <h4 className={cn("mt-8 scroll-m-20 font-medium tracking-tight", className)} {...props} />,
  h5: ({ className, ...props }: React.ComponentProps<"h5">) => <h5 className={cn("mt-6 scroll-m-20 font-medium text-sm tracking-tight", className)} {...props} />,
  h6: ({ className, ...props }: React.ComponentProps<"h6">) => <h6 className={cn("mt-6 scroll-m-20 font-medium text-xs uppercase tracking-wide", className)} {...props} />,
  hr: (props: React.ComponentProps<"hr">) => <hr className="my-4 md:my-8" {...props} />,
  Image: ({ src, className, width, height, alt, ...props }: React.ComponentProps<"img">) => <Image alt={alt || ""} className={cn("mt-6 rounded-md border", className)} height={Number(height)} src={typeof src === "string" ? src : ""} width={Number(width)} {...props} />,
  img: ({ className, alt, ...props }: React.ComponentProps<"img">) => <img alt={alt || ""} className={cn("mt-6 max-w-full rounded-md border", className)} {...props} />,
  Link: ({ className, ...props }: React.ComponentProps<typeof Link>) => <Link className={cn("font-medium underline underline-offset-4", className)} {...props} />,
  li: ({ className, ...props }: React.ComponentProps<"li">) => <li className={cn("mt-2", className)} {...props} />,
  ol: ({ className, ...props }: React.ComponentProps<"ol">) => <ol className={cn("my-6 ms-6 list-decimal text-muted-foreground", className)} {...props} />,
  p: ({ className, ...props }: React.ComponentProps<"p">) => <p className={cn("not-first:mt-6 text-muted-foreground leading-relaxed", className)} {...props} />,
  pre: ({ className, children, ...props }: React.ComponentProps<"pre">) => <ScrollArea className="**:data-[slot=scroll-area-scrollbar]:data-[orientation=horizontal]:mx-2 **:data-[slot=scroll-area-scrollbar]:data-[orientation=vertical]:my-2"><pre className={cn("w-max min-w-full px-4 py-3.5 text-[.8125rem] outline-none", className)} {...props}>{children}</pre></ScrollArea>,
  Step: ({ className, ...props }: React.ComponentProps<"h3">) => <h3 className={cn("mt-8 scroll-m-32 font-medium tracking-tight", className)} {...props} />,
  Steps: (props: React.ComponentProps<"div">) => <div className="steps [&>h3]:step mb-12 [counter-reset:step] *:[h3]:first:mt-0!" {...props} />,
  strong: ({ className, ...props }: React.HTMLAttributes<HTMLElement>) => <strong className={cn("font-medium text-foreground", className)} {...props} />,
  table: ({ className, ...props }: React.ComponentProps<"table">) => <div className="my-6 w-full overflow-x-auto rounded-lg border"><table className={cn("w-full min-w-max border-collapse text-sm", className)} {...props} /></div>,
  tbody: ({ className, ...props }: React.ComponentProps<"tbody">) => <tbody className={cn("divide-y divide-border", className)} {...props} />,
  td: ({ className, ...props }: React.ComponentProps<"td">) => <td className={cn("px-4 py-3 align-top text-muted-foreground", className)} {...props} />,
  th: ({ className, ...props }: React.ComponentProps<"th">) => <th className={cn("bg-muted/50 px-4 py-3 text-left font-medium text-foreground", className)} {...props} />,
  thead: ({ className, ...props }: React.ComponentProps<"thead">) => <thead className={cn("border-b border-border", className)} {...props} />,
  tr: ({ className, ...props }: React.ComponentProps<"tr">) => <tr className={cn("transition-colors hover:bg-muted/30", className)} {...props} />,
  ul: ({ className, ...props }: React.ComponentProps<"ul">) => <ul className={cn("my-6 ms-6 list-disc text-muted-foreground", className)} {...props} />,
};
