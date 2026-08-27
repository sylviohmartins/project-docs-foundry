import { Loader2Icon } from "lucide-react";
import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@project-docs-foundry/ui/lib/utils";

type LoadingVariant = "spinner" | "dots" | "ring" | "bars";

type LoadingSize = "xs" | "sm" | "default" | "lg" | "xl";

type LoadingProps = HTMLAttributes<HTMLDivElement> & {
  variant?: LoadingVariant;
  size?: LoadingSize;
  label?: ReactNode;
};

const SIZE_STYLES: Record<
  LoadingSize,
  {
    root: string;
    indicator: string;
    dot: string;
    dotsGap: string;
    bar: string;
    barsGap: string;
  }
> = {
  xs: {
    root: "gap-1 text-xs",
    indicator: "size-3",
    dot: "size-1",
    dotsGap: "gap-1",
    bar: "h-1.5 w-0.5",
    barsGap: "gap-0.5",
  },
  sm: {
    root: "gap-1.5 text-xs",
    indicator: "size-3.5",
    dot: "size-1",
    dotsGap: "gap-1",
    bar: "h-2 w-0.5",
    barsGap: "gap-0.5",
  },
  default: {
    root: "gap-2 text-sm",
    indicator: "size-4",
    dot: "size-1.5",
    dotsGap: "gap-1",
    bar: "h-3 w-0.5",
    barsGap: "gap-0.75",
  },
  lg: {
    root: "gap-2.5 text-base",
    indicator: "size-5",
    dot: "size-2",
    dotsGap: "gap-1.5",
    bar: "h-4 w-1",
    barsGap: "gap-1",
  },
  xl: {
    root: "gap-3 text-lg",
    indicator: "size-6",
    dot: "size-2.5",
    dotsGap: "gap-2",
    bar: "h-5 w-1",
    barsGap: "gap-1.5",
  },
};

function Loading({
  className,
  variant = "spinner",
  size = "default",
  label,
  ...props
}: LoadingProps) {
  const styles = SIZE_STYLES[size];

  const indicator = renderIndicator(variant, styles);

  return (
    <div
      aria-live="polite"
      className={cn(
        "inline-flex items-center text-muted-foreground",
        styles.root,
        className,
      )}
      role="status"
      {...props}
    >
      {indicator}
      {label ? <span>{label}</span> : <span className="sr-only">Loading</span>}
    </div>
  );
}

function renderIndicator(
  variant: LoadingVariant,
  styles: (typeof SIZE_STYLES)[LoadingSize],
) {
  if (variant === "spinner") {
    return (
      <Loader2Icon
        aria-hidden="true"
        className={cn("animate-spin", styles.indicator)}
        data-slot="loading-indicator"
      />
    );
  }

  if (variant === "ring") {
    return (
      <span
        aria-hidden="true"
        className={cn(
          "relative inline-flex items-center justify-center",
          styles.indicator,
        )}
        data-slot="loading-indicator"
      >
        <span className="absolute inset-[18%] animate-ping rounded-full border border-current/55 [animation-duration:1.1s]" />
        <span className="absolute inset-[18%] animate-ping rounded-full border border-current/35 [animation-delay:275ms] [animation-duration:1.1s]" />
      </span>
    );
  }

  if (variant === "dots") {
    const dots = [0, 1, 2];
    return (
      <span
        aria-hidden="true"
        className={cn("inline-flex items-center", styles.dotsGap)}
        data-slot="loading-indicator"
      >
        {dots.map((dot) => {
          const isCenter = dot === 1;
          return (
            <span
              className={cn(
                "inline-flex items-center justify-center",
                styles.dot,
              )}
              key={`dot-${dot}`}
            >
              <svg className="size-full" viewBox="0 0 10 10">
                <circle className="fill-current" cx="5" cy="5" r="2">
                  <animate
                    attributeName="r"
                    begin={isCenter ? "0s" : "0.45s"}
                    dur="0.9s"
                    repeatCount="indefinite"
                    values="2.1;3.7;2.1"
                  />
                  <animate
                    attributeName="opacity"
                    begin={isCenter ? "0s" : "0.45s"}
                    dur="0.9s"
                    repeatCount="indefinite"
                    values="0.45;1;0.45"
                  />
                </circle>
              </svg>
            </span>
          );
        })}
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn("inline-flex items-end", styles.barsGap)}
      data-slot="loading-indicator"
    >
      {[0, 1, 2].map((bar) => (
        <span
          className={cn(
            "origin-bottom animate-[bounce_0.9s_infinite] rounded-xs bg-current [animation-timing-function:cubic-bezier(0.45,0.05,0.55,0.95)]",
            styles.bar,
          )}
          key={`bar-${bar}`}
          style={{ animationDelay: `${bar * 120}ms` }}
        />
      ))}
    </span>
  );
}

export type { LoadingSize, LoadingVariant };
export { Loading };
