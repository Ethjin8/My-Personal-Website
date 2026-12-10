"use client";

import { toggleTheme, useTheme, type Theme } from "../lib/theme";

const THEME_LABELS: Record<Theme, string> = { ucla: "UCLA", tphs: "TPHS" };

/** Split-circle swatch previewing the theme you'd switch *to*. */
function ThemeSwatch({ theme, className }: { theme: Theme; className: string }) {
  const isTPHS = theme === "tphs";
  return (
    <span className={`relative block rounded-full overflow-hidden border-2 border-current/10 ${className}`}>
      <span
        className="absolute inset-0 transition-transform duration-500"
        style={{
          background: isTPHS
            ? "linear-gradient(135deg, #2774AE 50%, #FFD100 50%)"
            : "linear-gradient(135deg, #C4362A 50%, #FFD700 50%)",
          transform: isTPHS ? "rotate(180deg)" : "rotate(0deg)",
        }}
      />
    </span>
  );
}

function switchLabel(theme: Theme) {
  return `Switch to ${THEME_LABELS[theme === "ucla" ? "tphs" : "ucla"]} theme`;
}

/** The site's theme toggle, shown in the navbar on every page and screen size. */
export function NavThemeToggle() {
  const theme = useTheme();

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={switchLabel(theme)}
      title={switchLabel(theme)}
      data-theme-state={theme}
      className="relative z-10 flex items-center justify-center w-8 h-8 rounded-full cursor-pointer transition-transform duration-200 hover:scale-110 active:scale-95"
      style={{ color: "var(--text-secondary)" }}
    >
      <ThemeSwatch theme={theme} className="w-6 h-6" />
    </button>
  );
}
