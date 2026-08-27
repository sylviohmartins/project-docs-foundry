import type { PropsWithChildren } from "react";
import { DocsLayout } from "@project-docs-foundry/docs/components/docs-layout";
import { docsConfig } from "@/src/config";
import { source } from "@/src/lib/source";

export default function Layout({ children }: PropsWithChildren) {
  return <DocsLayout newPages={docsConfig.newPages} tree={source.pageTree}>{children}</DocsLayout>;
}
