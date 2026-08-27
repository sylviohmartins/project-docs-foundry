"use client";

import { Moon, Sun } from "lucide-react";
import * as React from "react";

import { Button } from "@project-docs-foundry/ui/components/button";
import { useAppearance } from "@project-docs-foundry/ui/shared/appearance-provider";

export function ModeSwitcher() {
  const { effectiveMode, toggleMode } = useAppearance();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  const isDark = effectiveMode === "dark";
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  if (!mounted) {
    return (
      <Button className="group/trigger" size="icon" variant="ghost">
        <Sun className="h-[1.2rem] w-[1.2rem]" />
        <span className="sr-only">Switch theme</span>
      </Button>
    );
  }

  return (
    <Button
      aria-label={label}
      className="group/trigger"
      onClick={toggleMode}
      size="icon"
      variant="ghost"
    >
      {isDark ? (
        <Sun className="h-[1.2rem] w-[1.2rem]" />
      ) : (
        <Moon className="h-[1.2rem] w-[1.2rem]" />
      )}
      <span className="sr-only">{label}</span>
    </Button>
  );
}
