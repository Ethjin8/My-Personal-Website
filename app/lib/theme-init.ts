// Server-safe (no React). Imported by app/layout.tsx; see app/lib/theme.ts for the theme state machine.
export const THEME_STORAGE_KEY = "theme";

/** Inline <head> script: applies the saved theme before first paint. */
export const THEME_INIT_SCRIPT = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="tphs")document.documentElement.setAttribute("data-theme","tphs")}catch(e){}`;
