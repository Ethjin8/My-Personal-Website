"use client";

import { useRef, useState, useLayoutEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { NavThemeToggle } from "./color-toggle";

const NAV_ITEMS = [
  { label: "about", href: "/" },
  { label: "experience", href: "/experience" },
  { label: "projects", href: "/projects" },
];

export default function Navbar() {
  const pathname = usePathname();
  const itemRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  // Pill state: null = hidden (not measured yet, or current page isn't a nav item); otherwise measured position.
  const [pill, setPill] = useState<{ left: number; width: number } | null>(
    null
  );

  useLayoutEffect(() => {
    function measure() {
      const activeIndex = NAV_ITEMS.findIndex((item) => item.href === pathname);
      const el = activeIndex === -1 ? null : itemRefs.current[activeIndex];
      setPill(el ? { left: el.offsetLeft, width: el.offsetWidth } : null);
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [pathname]);

  return (
    <nav className="site-zoom fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div className="glass-card glass-nav rounded-full px-2 py-2 flex items-center gap-1 relative" data-active-page={pathname}>
        {pill && (
          <motion.span
            className="absolute top-2 bottom-2 rounded-full glass-pill"
            initial={false}
            animate={{ left: pill.left, width: pill.width }}
            transition={{
              type: "spring",
              stiffness: 350,
              damping: 30,
            }}
          />
        )}
        {NAV_ITEMS.map((item, i) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="relative px-3 sm:px-4 py-2 text-xs sm:text-sm font-display font-bold tracking-wide transition-colors duration-200 z-10"
              style={{
                color: isActive
                  ? "var(--nav-active)"
                  : "var(--text-secondary)",
              }}
            >
              {item.label}
            </Link>
          );
        })}
        {/* Theme toggle (the site's only one). Navbar width matters on the desktop homepage:
            it must fit the center grid column between Currently Into / Currently Building. */}
        <span aria-hidden className="w-px h-5 mx-0.5 opacity-20" style={{ backgroundColor: "var(--text-secondary)" }} />
        <NavThemeToggle />
      </div>
    </nav>
  );
}
