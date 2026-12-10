"use client";

import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "./theme-init";

/**
 * Theme state machine: "ucla" <-> "tphs" (toggle is the only transition).
 *
 * Single source of truth: the `data-theme` attribute on <html>.
 * - Absent = "ucla", "tphs" = TPHS. CSS variables in globals.css key off it.
 * - Set before first paint by THEME_INIT_SCRIPT (app/lib/theme-init.ts, inlined in app/layout.tsx), so every
 *   page loads in the saved theme with no flash.
 * - localStorage only persists the choice between visits; it is never read
 *   at runtime except by the init script.
 * - Components read it with useTheme(), which subscribes to the attribute.
 */
export type Theme = "ucla" | "tphs";

function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "tphs" ? "tphs" : "ucla";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

export function setTheme(theme: Theme) {
  if (theme === "tphs") {
    document.documentElement.setAttribute("data-theme", "tphs");
  } else {
    document.documentElement.removeAttribute("data-theme");
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage unavailable (private mode): theme still applies for this visit.
  }
}

export function toggleTheme() {
  setTheme(readTheme() === "ucla" ? "tphs" : "ucla");
}

/** Current theme. Renders "ucla" on the server, then the real value after hydration. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, readTheme, () => "ucla");
}
