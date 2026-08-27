"use client";

import { ThemeProvider as NextThemesProvider, useTheme } from "next-themes";
import * as React from "react";

export type AppearanceMode = "dark" | "light" | "system";
export type EffectiveAppearanceMode = Exclude<AppearanceMode, "system">;

type AppearanceContextValue = {
  effectiveMode: EffectiveAppearanceMode | undefined;
  mode: AppearanceMode;
  setMode: (mode: AppearanceMode) => void;
  toggleMode: () => void;
};

const AppearanceContext = React.createContext<AppearanceContextValue>({
  effectiveMode: undefined,
  mode: "system",
  setMode: () => {},
  toggleMode: () => {},
});

export function useAppearance() {
  return React.useContext(AppearanceContext);
}

export function AppearanceProvider({ children }: React.PropsWithChildren) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
      enableColorScheme
      enableSystem
    >
      <AppearanceProviderContent>{children}</AppearanceProviderContent>
    </NextThemesProvider>
  );
}

function AppearanceProviderContent({ children }: React.PropsWithChildren) {
  const { resolvedTheme, setTheme, theme } = useTheme();
  const mode = (theme ?? "system") as AppearanceMode;
  const effectiveMode =
    resolvedTheme === "dark" || resolvedTheme === "light" ? resolvedTheme : undefined;

  const value = React.useMemo<AppearanceContextValue>(
    () => ({
      effectiveMode,
      mode,
      setMode: (nextMode) => setTheme(nextMode),
      toggleMode: () => setTheme(effectiveMode === "dark" ? "light" : "dark"),
    }),
    [effectiveMode, mode, setTheme],
  );

  return <AppearanceContext.Provider value={value}>{children}</AppearanceContext.Provider>;
}
