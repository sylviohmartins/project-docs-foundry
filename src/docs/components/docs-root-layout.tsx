import type * as React from "react";

import { AnchoredToastProvider, ToastProvider } from "@project-docs-foundry/ui/components/toast";
import { fontHeading, fontMono, fontSans } from "@project-docs-foundry/ui/fonts";
import { AppearanceProvider } from "@project-docs-foundry/ui/shared/appearance-provider";

export type DocsRootLayoutProps = React.PropsWithChildren<{
  navbar?: React.ReactNode;

  /**
   * The language attribute for the HTML tag.
   * @default "en"
   */
  lang?: string;
}>;

/**
 * The root layout component for documentation pages.
 * Wraps content in AppearanceProvider, ToastProvider and sets up basic HTML structure.
 * Includes global styles, fonts, and layout base.
 *
 * @example
 * ```tsx
 * import type { PropsWithChildren } from "react"
 *
 * import { DocsRootLayout } from "@/components/docs-root-layout"
 * import { DocsHeader } from "@/components/docs-header"
 *
 * export default function RootLayout({ children }: PropsWithChildren) {
 *   return (
 *     <DocsRootLayout navbar={<DocsHeader />}>
 *       {children}
 *     </DocsRootLayout>
 *   )
 * }
 * ```
 */
export function DocsRootLayout({ children, navbar, lang = "en" }: DocsRootLayoutProps) {
  return (
    <html lang={lang} suppressHydrationWarning>
      <body
        className={`${fontSans.variable} ${fontHeading.variable} ${fontMono.variable} relative bg-sidebar font-sans text-foreground antialiased`}
      >
        <AppearanceProvider>
          <ToastProvider>
            <AnchoredToastProvider>
              <div className="relative isolate flex min-h-svh flex-col overflow-clip [--header-height:4rem]">
                {/* Decorative grid lines */}
                <div
                  aria-hidden="true"
                  className="container pointer-events-none absolute inset-0 z-45 before:absolute before:inset-y-0 before:-left-3 before:w-px before:bg-border/64 after:absolute after:inset-y-0 after:-right-3 after:w-px after:bg-border/64"
                />
                {/* Decorative corner accents */}
                <div
                  aria-hidden="true"
                  className="container pointer-events-none fixed inset-0 z-45 before:absolute before:top-[calc(var(--header-height)-4.5px)] before:-left-[11.5px] before:z-1 before:-ml-1 before:size-2 before:rounded-[2px] before:border before:border-border before:bg-popover before:bg-clip-padding before:shadow-xs/5 after:absolute after:top-[calc(var(--header-height)-4.5px)] after:-right-[11.5px] after:z-1 after:-mr-1 after:size-2 after:rounded-[2px] after:border after:border-border after:bg-background after:bg-clip-padding after:shadow-xs/5 dark:after:bg-clip-border dark:before:bg-clip-border"
                />
                {navbar}
                {children}
              </div>
            </AnchoredToastProvider>
          </ToastProvider>
        </AppearanceProvider>
      </body>
    </html>
  );
}
