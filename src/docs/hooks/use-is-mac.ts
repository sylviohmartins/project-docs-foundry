import { useEffect, useState } from "react";

/**
 * A hook that detects if the user is running on a macOS device.
 * Useful for showing Mac-specific keyboard shortcuts (e.g. ⌘ vs Ctrl).
 *
 * @returns `true` if the platform is macOS, `false` otherwise.
 *
 * @example
 * ```tsx
 * const isMac = useIsMac();
 *
 * return <kbd>{isMac ? "⌘" : "Ctrl"}</kbd>;
 * ```
 */
export function useIsMac() {
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(navigator.platform.toUpperCase().includes("MAC"));
  }, []);

  return isMac;
}
