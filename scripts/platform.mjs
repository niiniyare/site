import { existsSync } from "node:fs";

/**
 * True when running inside Termux (Android). Termux sets TERMUX_VERSION in
 * every shell; the filesystem check is a fallback for shells that don't
 * inherit it (e.g. some CI-style invocations inside Termux:API or scripts).
 */
export function isTermux() {
  return Boolean(process.env.TERMUX_VERSION) || existsSync("/data/data/com.termux/files/usr");
}
