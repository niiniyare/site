#!/usr/bin/env node
/**
 * Auto-correction for Termux/Android installs: on some Termux setups the
 * plain `/usr/bin/env` path doesn't exist (Termux's whole filesystem lives
 * under /data/data/com.termux/files, with no symlink from the standard root),
 * so a `#!/usr/bin/env node` shebang fails whenever something execs the file
 * directly instead of invoking `node <file>`. This rewrites those shebangs
 * in place to the Termux-prefixed path, exactly as the `termux-fix-shebang`
 * utility does, but without depending on that utility being installed.
 *
 * Two layers get fixed, because both broke independently in practice:
 *  1. Every target in this project's node_modules/.bin (next, tsc, ...).
 *  2. The *global* npm and npx launchers themselves, if they have the same
 *     broken shebang — on some Termux installs this is true even for a
 *     stock Node/npm setup, and it's why "npm install" can fail before this
 *     script ever gets a chance to run as a postinstall hook. Fixing them
 *     here means the next plain "npm ..."/"npx ..." typed directly in the
 *     shell (outside any wrapper) starts working too.
 *
 * No-op on any other platform, and a no-op on repeat runs (idempotent), so
 * it is safe to run on every install and every build/dev/start.
 */
import { existsSync, readdirSync, readFileSync, realpathSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import { isTermux } from "./platform.mjs";

const TERMUX_BIN = "/data/data/com.termux/files/usr/bin";
// Matches "#!<anything>/bin/<rest of line>" or "#!<anything>/sbin/<rest of line>",
// keeping <rest of line> intact (e.g. "env node", with its argument) rather
// than truncating at the first space.
const SHEBANG_LINE = /^#!.*\/(?:bin|sbin)\/(.+)$/;

/** Exported for a standalone sanity check; takes one file's full text, returns the fixed text or null if nothing to fix. */
export function fixedShebang(contents) {
  const firstNewline = contents.indexOf("\n");
  const firstLine = firstNewline === -1 ? contents : contents.slice(0, firstNewline);
  const match = firstLine.match(SHEBANG_LINE);
  if (!match) return null;
  const correctLine = `#!${TERMUX_BIN}/${match[1]}`;
  if (firstLine === correctLine) return null; // already fixed
  return correctLine + contents.slice(firstNewline === -1 ? contents.length : firstNewline);
}

function fixFile(path) {
  const rewritten = fixedShebang(readFileSync(path, "utf8"));
  if (rewritten === null) return false;
  writeFileSync(path, rewritten);
  return true;
}

function fixShebangsInDir(binDir) {
  if (!existsSync(binDir)) return 0;
  let fixed = 0;
  for (const entry of readdirSync(binDir)) {
    let target;
    try {
      target = realpathSync(join(binDir, entry));
    } catch {
      continue; // broken symlink
    }
    if (!statSync(target).isFile()) continue;
    if (fixFile(target)) fixed++;
  }
  return fixed;
}

/** Resolves the real file the shell's `<name>` on PATH ultimately points to. */
function resolveGlobalTarget(name) {
  const result = spawnSync("sh", ["-c", `command -v ${name}`], { encoding: "utf8" });
  const binPath = result.stdout?.trim();
  if (!binPath) return null;
  try {
    return realpathSync(binPath);
  } catch {
    return null;
  }
}

if (isTermux()) {
  let fixed = fixShebangsInDir(join(process.cwd(), "node_modules", ".bin"));

  for (const name of ["npm", "npx"]) {
    const target = resolveGlobalTarget(name);
    if (target && fixFile(target)) {
      fixed++;
      console.log(`[fix-shebangs] corrected the global ${name} launcher (${target}).`);
    }
  }

  if (fixed) console.log(`[fix-shebangs] corrected ${fixed} target(s) total for Termux.`);
}
