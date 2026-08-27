import "./globals.css";

import type { Metadata } from "next";
import type { PropsWithChildren } from "react";

import { DocsHeader } from "@project-docs-foundry/docs/components/docs-header";
import { DocsRootLayout } from "@project-docs-foundry/docs/components/docs-root-layout";
import { docsConfig } from "@/src/config";
import { source } from "@/src/lib/source";

export const metadata: Metadata = {
  title: docsConfig.project.name,
  description: docsConfig.project.description,
  metadataBase: new URL(docsConfig.site.url),
};

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <DocsRootLayout
      navbar={
        <DocsHeader
          brand={docsConfig.project.name}
          navItems={docsConfig.navigation}
          newPages={docsConfig.newPages}
          repositoryUrl={docsConfig.site.repositoryUrl || undefined}
          tree={source.pageTree}
        />
      }
    >
      {children}
    </DocsRootLayout>
  );
}
