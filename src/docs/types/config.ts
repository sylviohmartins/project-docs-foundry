import type { InstallationType } from "./installation-type";
import type { PackageManager } from "./package-manager";

export type Config = {
  packageManager: PackageManager;
  installationType: InstallationType;
};
