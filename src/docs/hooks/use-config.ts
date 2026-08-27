import { useAtom } from "jotai";
import { atomWithStorage } from "jotai/utils";

import type { Config } from "../types/config";

const configAtom = atomWithStorage<Config>("config", {
  installationType: "package",
  packageManager: "bun",
});

/**
 * A hook to access and update the global documentation configuration.
 * Persists state to local storage using Jotai atoms.
 *
 * Useful for accessing user preferences like the selected package manager (npm, pnpm, etc.)
 * or installation method (Package, CLI, or Manual).
 *
 * @example
 * ```tsx
 * const [config, setConfig] = useConfig();
 *
 * return (
 *   <button onClick={() => setConfig({ ...config, packageManager: "npm" })}>
 *     Switch to NPM
 *   </button>
 * );
 * ```
 */
export function useConfig() {
  return useAtom(configAtom);
}
