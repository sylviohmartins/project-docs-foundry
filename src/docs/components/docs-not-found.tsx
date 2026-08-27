"use client";

import { RiArrowLeftLine } from "@remixicon/react";
import Link from "next/link";

import { Button } from "@project-docs-foundry/ui/components/button";
import { cn } from "@project-docs-foundry/ui/lib/utils";
import {
  PageHeader,
  PageHeaderDescription,
  PageHeaderHeading,
} from "@project-docs-foundry/ui/shared/page-header";

export interface DocsNotFoundProps extends React.ComponentProps<"div"> {
  /**
   * The title of the 404 page.
   * @default "Page Not Found"
   */
  title?: string;

  /**
   * The description text.
   * @default "The page you're looking for doesn't exist or may have been moved."
   */
  description?: string;

  /**
   * The text label for the back button.
   * @default "Back to Home"
   */
  backLabel?: string;

  /**
   * The URL for the back button.
   * @default "/"
   */
  backHref?: string;
}

/**
 * A configurable 404 page component for documentation.
 *
 * @example
 * ```tsx
 * <DocsNotFound
 *   title="Not Found"
 *   description="This page is missing."
 *   backLabel="Go back"
 *   backHref="/docs"
 * />
 * ```
 */
export function DocsNotFound({
  title = "Page Not Found",
  description = "The page you're looking for doesn't exist or may have been moved.",
  backLabel = "Back to Home",
  backHref = "/",
  className,
  ...props
}: DocsNotFoundProps) {
  return (
    <div className={cn("container w-full", className)} {...props}>
      <PageHeader>
        <PageHeaderHeading>{title}</PageHeaderHeading>
        <PageHeaderDescription>{description}</PageHeaderDescription>
        <div className="mt-4">
          <Button
            className="group"
            render={
              <Link href={backHref}>
                <RiArrowLeftLine
                  aria-hidden="true"
                  className="-ms-1 opacity-60 transition-transform group-hover:-translate-x-0.5"
                />
                {backLabel}
              </Link>
            }
            size="lg"
          />
        </div>
      </PageHeader>
    </div>
  );
}
