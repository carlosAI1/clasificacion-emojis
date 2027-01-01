/**
 * @file build-mobile.mjs
 * @description Ejecuta `next build` en modo exportación estática (`CAPACITOR_BUILD=true`)
 * de forma compatible con Windows (PowerShell / cmd), macOS y Linux para generar `out/`.
 */

import { spawnSync } from "node:child_process";

const isWindows = process.platform === "win32";
const result = spawnSync(
  isWindows ? "npx.cmd" : "npx",
  ["next", "build"],
  {
    stdio: "inherit",
    shell: isWindows,
    env: {
      ...process.env,
      CAPACITOR_BUILD: "true",
    },
  }
);

process.exit(result.status ?? 1);
