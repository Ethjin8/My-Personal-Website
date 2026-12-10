"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { IoAirplane } from "react-icons/io5";

interface Internship {
  /** Not displayed: used as the logo's alt text. */
  company: string;
  /** e.g. "Summer 2027" */
  dates: string;
  /** Shown bottom-right. Omit to show "Location TBD". */
  location?: string;
  /** Path under /public. Without one, the split-flap "revealing soon" board is shown. */
  logo?: string;
}

// TODO(Ethan): add `logo` (and `location`) when the internship is announced; the board flips to the logo.
const NEXT_INTERNSHIP: Internship = {
  company: "Upcoming internship",
  dates: "Summer 2027",
};

const TILE_COUNT = 4;
const HIDDEN = "?";
const LETTERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

/**
 * Departures-board teaser: tiles read "? ? ? ?". Each time `shuffleKey` changes (card hover),
 * every tile flips through random letters and settles back on "?", left to right.
 * Skipped entirely with prefers-reduced-motion.
 */
function SplitFlapReveal({ shuffleKey }: { shuffleKey: number }) {
  const [tiles, setTiles] = useState<string[]>(() => Array(TILE_COUNT).fill(HIDDEN));

  useEffect(() => {
    if (shuffleKey === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const settled = new Set<number>();
    const tick = window.setInterval(() => {
      setTiles((prev) => prev.map((_, i) => (settled.has(i) ? HIDDEN : LETTERS[Math.floor(Math.random() * LETTERS.length)])));
    }, 55);
    const timeouts = Array.from({ length: TILE_COUNT }, (_, i) =>
      window.setTimeout(() => {
        settled.add(i);
        if (settled.size === TILE_COUNT) {
          window.clearInterval(tick);
          setTiles(Array(TILE_COUNT).fill(HIDDEN));
        }
      }, 420 + i * 140)
    );
    return () => {
      window.clearInterval(tick);
      timeouts.forEach(window.clearTimeout);
    };
  }, [shuffleKey]);

  return (
    <div className="flex flex-col items-center gap-1.5">
      <div className="flex gap-1" aria-hidden>
        {tiles.map((ch, i) => (
          <span
            key={i}
            className="neu-raised relative w-[22px] h-[30px] rounded-md flex items-center justify-center font-display font-bold text-sm"
            style={{ color: "var(--ucla-blue)" }}
          >
            {ch}
            {/* Flap seam */}
            <span className="absolute inset-x-0 top-1/2 h-px opacity-20" style={{ backgroundColor: "var(--text-secondary)" }} />
          </span>
        ))}
      </div>
      <span className="text-[10px] font-medium tracking-wide" style={{ color: "var(--text-secondary)" }}>
        Revealing soon…
      </span>
    </div>
  );
}

/**
 * "Next stop…" boarding-pass card. Desktop: fills its grid cell beside the typewriter.
 * Adaptive layout: the root is a container; at ≥420px wide the pass turns horizontal.
 * Hovering flies the plane along the perforation (disabled with reduced motion).
 */
export default function NextStop() {
  const { company, dates, location, logo } = NEXT_INTERNSHIP;
  const [shuffleKey, setShuffleKey] = useState(0);

  return (
    <div className="@container w-full h-full">
      <div
        className="group neu-raised rounded-2xl relative w-full h-full flex flex-col @[420px]:flex-row"
        onMouseEnter={() => setShuffleKey((k) => k + 1)}
      >
        {/* Main stub: who and what */}
        <div className="flex-1 min-w-0 px-4 pt-3 pb-2 @[420px]:py-4 @[420px]:pl-6 flex flex-col">
          <h3
            className="text-xs font-display font-bold tracking-[0.2em] uppercase text-center @[420px]:text-left mb-2.5"
            style={{ color: "var(--ucla-blue)" }}
          >
            Next Stop…
          </h3>
          {/* Logo slot: the company logo once announced, until then a "revealing soon" board */}
          <div
            className="neu-inset rounded-xl flex-1 min-h-[64px] @[420px]:w-[220px] relative flex items-center justify-center overflow-hidden"
            role={logo ? undefined : "img"}
            aria-label={logo ? undefined : "Next internship: revealing soon"}
          >
            {logo ? (
              <Image src={logo} alt={company} fill className="object-contain p-2.5" sizes="160px" />
            ) : (
              <SplitFlapReveal shuffleKey={shuffleKey} />
            )}
          </div>
        </div>

        {/* Perforation: horizontal tear line (narrow) / vertical (wide), with notches cut into the card edges */}
        <div className="relative shrink-0 h-4 mx-3 @[420px]:h-auto @[420px]:w-4 @[420px]:mx-0 @[420px]:my-3" aria-hidden>
          <span className="absolute inset-x-0 top-1/2 border-t-2 border-dashed opacity-25 @[420px]:inset-x-auto @[420px]:inset-y-0 @[420px]:left-1/2 @[420px]:top-0 @[420px]:border-t-0 @[420px]:border-l-2"
            style={{ borderColor: "var(--text-secondary)" }}
          />
          <IoAirplane
            className="absolute top-1/2 left-0 -translate-y-1/2 text-[13px] transition-[left] duration-1000 ease-in-out group-hover:left-[calc(100%-13px)] motion-reduce:transition-none @[420px]:hidden"
            style={{ color: "var(--ucla-blue)" }}
          />
          {/* Notches: centered on the card edges (perforation is inset 12px, notch is 14px) */}
          <span className="ticket-notch top-1/2 -translate-y-1/2 -left-[19px] @[420px]:hidden" />
          <span className="ticket-notch ticket-notch-right top-1/2 -translate-y-1/2 -right-[19px] @[420px]:hidden" />
        </div>

        {/* Destination stub: when and where */}
        <div className="px-4 pb-3 pt-1 @[420px]:py-4 @[420px]:pr-6 @[420px]:pl-4 flex items-center justify-between gap-2 @[420px]:flex-col @[420px]:justify-center @[420px]:items-end">
          <span
            className="neu-inset rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap"
            style={{ color: "var(--ucla-blue)" }}
          >
            {dates}
          </span>
          <span className="text-[10px] truncate" style={{ color: "var(--text-secondary)" }}>
            {location ?? "Location TBD"}
          </span>
        </div>
      </div>
    </div>
  );
}
