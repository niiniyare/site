#!/usr/bin/env node
/**
 * Unified command runner for dev/build/start/typecheck.
 *
 * Two problems this solves at once:
 *  1. Platform-correct bundler flag: Next.js 16's default bundler
 *     (Turbopack) needs a native binary that isn't available in every
 *     sandboxed Termux/Android install; `--webpack` forces the pure-JS
 *     bundler there. On a normal computer, no flag is passed and Next uses
 *     its own default. `next start` never accepts `--webpack` (only
 *     `dev`/`build` do) — passing it is a hard error, not a no-op.
 *  2. Shebang-proof invocation: instead of executing node_modules/.bin/<x>
 *     directly (which relies on the OS resolving its #! line — broken on
 *     some Termux installs even after scripts/fix-shebangs.mjs, e.g. if a
 *     tool spawns the bin by path rather than through PATH), this resolves
 *     the bin's real target file and invokes it as `node <file> ...args`,
 *     which never depends on shebang execution at all.
 */
import { realpathSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { isTermux } from "./platform.mjs";

function resolveBin(name) {
  return realpathSync(join(process.cwd(), "node_modules", ".bin", name));
}

function run(binName, args) {
  const result = spawnSync(process.execPath, [resolveBin(binName), ...args], { stdio: "inherit" });
  if (result.error) throw result.error;
  return result.status ?? 1;
}

function withBundlerFlag(args) {
  return isTermux() ? ["--webpack", ...args] : args;
}

const [, , command, ...rest] = process.argv;

const commands = {
  dev: () => run("next", ["dev", ...withBundlerFlag(rest)]),
  build: () => run("next", ["build", ...withBundlerFlag(rest)]),
  start: () => run("next", ["start", ...rest]), // no --webpack: next start rejects it outright
  typecheck: () => run("tsc", ["--noEmit", ...rest]),
};

const handler = commands[command];
if (!handler) {
  console.error(`Usage: node scripts/run.mjs <${Object.keys(commands).join("|")}> [...args]`);
  process.exit(2);
}
process.exit(handler());
