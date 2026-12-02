/** Theme modes, the storage key, and the colours the browser chrome uses. */
export const THEME_KEY = "awo-theme";
export const themeModes = ["system", "light", "dark"] as const;
export type ThemeMode = (typeof themeModes)[number];
export type ResolvedTheme = "light" | "dark";

/** Browser toolbar colour (`<meta name="theme-color">`) for each resolved theme. */
export const themeColor: Record<ResolvedTheme, string> = { light: "#ffffff", dark: "#041029" };

export const isThemeMode = (value: unknown): value is ThemeMode =>
  typeof value === "string" && (themeModes as readonly string[]).includes(value);

/**
 * Runs in <head> before first paint: resolves the stored choice (or the OS
 * setting in System mode) and writes it to <html>. Kept tiny and dependency
 * free; every storage access is guarded because storage can throw.
 */
export const themeScript = `(function(){var d=document.documentElement,m="system";try{var s=localStorage.getItem(${JSON.stringify(THEME_KEY)});if(s==="light"||s==="dark"||s==="system")m=s}catch(e){}var r=m==="system"?(window.matchMedia&&matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):m;d.setAttribute("data-theme",r);d.setAttribute("data-theme-mode",m);var c=r==="dark"?${JSON.stringify(themeColor.dark)}:${JSON.stringify(themeColor.light)};var t=document.querySelectorAll('meta[name="theme-color"]');for(var i=0;i<t.length;i++){t[i].setAttribute("content",c);t[i].removeAttribute("media")}})()`;

export function readStoredMode(): ThemeMode {
  try {
    const value = localStorage.getItem(THEME_KEY);
    return isThemeMode(value) ? value : "system";
  } catch {
    return "system";
  }
}

export function systemTheme(): ResolvedTheme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
}

/** Writes a mode to <html> and the browser chrome. Does not touch storage. */
export function applyTheme(mode: ThemeMode): ResolvedTheme {
  const resolved = mode === "system" ? systemTheme() : mode;
  const root = document.documentElement;
  root.setAttribute("data-theme", resolved);
  root.setAttribute("data-theme-mode", mode);
  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", themeColor[resolved]);
    meta.removeAttribute("media");
  });
  return resolved;
}

export function storeMode(mode: ThemeMode) {
  try {
    localStorage.setItem(THEME_KEY, mode);
  } catch {
    // Storage blocked (private mode, policy): the choice lasts for this page only.
  }
}
