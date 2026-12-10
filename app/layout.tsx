import type { Metadata } from "next";
import { DM_Sans, Libre_Baskerville } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";
import { THEME_INIT_SCRIPT } from "./lib/theme-init";
import { DESK_SCALE_SCRIPT } from "./lib/desk-layout";

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const displayFont = Libre_Baskerville({
  subsets: ["latin"],
  weight: ["400", "700"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Ethan Jin",
    template: "%s | Ethan Jin",
  },
  description: "Personal site of Ethan Jin",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // suppressHydrationWarning: THEME_INIT_SCRIPT may set data-theme on <html> before React hydrates.
    <html lang="en" className={`${dmSans.variable} ${displayFont.variable}`} suppressHydrationWarning>
      <head>
        {/* Applies the saved theme before first paint (no UCLA→TPHS flash). See app/lib/theme-init.ts. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        {/* Sizes the desktop homepage canvas before first paint. See app/lib/desk-layout.ts. */}
        <script dangerouslySetInnerHTML={{ __html: DESK_SCALE_SCRIPT }} />
      </head>
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
