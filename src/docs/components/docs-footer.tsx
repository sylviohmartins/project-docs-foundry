import Link from "next/link";

export interface DocsFooterProps extends React.ComponentProps<"footer"> {
  /**
   * The primary text for the logo/brand.
   * @default "Project Docs"
   */
  logoText?: string;

  /**
   * The suffix text (smaller/lighter) for the logo/brand.
   */
  logoSuffix?: string;

  /**
   * The description text or copyright notice.
   * @default "Project documentation."
   */
  description?: React.ReactNode;
}

/**
 * The footer component for documentation sites.
 * Displays branding and community/copyright information.
 *
 * @example
 * ```tsx
 * // Default usage
 * <DocsFooter />
 *
 * // Custom usage
 * <DocsFooter
 *   logoText="Acme"
 *   logoSuffix="Docs"
 *   description="© 2024 Acme Corp. All rights reserved."
 * />
 * ```
 */
export function DocsFooter({
  logoText = "Project Docs",
  logoSuffix = "",
  description = "Project documentation.",
  className,
  ...props
}: DocsFooterProps) {
  return (
    <footer className="flex flex-col gap-0.5" {...props}>
      <p>
        <Link className="font-heading font-semibold text-lg" href="/">
          {logoText} <span className="text-muted-foreground/72">{logoSuffix}</span>
        </Link>
      </p>
      <div className="text-muted-foreground text-sm">{description}</div>
    </footer>
  );
}
