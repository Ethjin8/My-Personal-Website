"use client";

import { useState } from "react";
import Image from "next/image";

// Photos are 100x130 at most, shrinking with the fan area's height (cqh) to stay inside the card.
// The side photos' offset shrinks in proportion (60/130 of the photo height).
const FAN_OFFSET = "min(60px, 41.5cqh)";

const interests = [
  { id: "basketball", imageSrc: "/images/homepage/curry.jpg" },
  { id: "badminton", imageSrc: "/images/homepage/LCW-jump-smash-1-scaled.jpg" },
  { id: "daredevil", imageSrc: "/images/homepage/daredevil-s3-poster.jpg" },
];

export default function CurrentlyInto() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const getPosition = (index: number) => {
    const diff = (index - activeIndex + interests.length) % interests.length;
    if (diff === 0) return "front";
    if (diff === 1) return "right";
    return "left";
  };

  const positionStyles: Record<string, React.CSSProperties> = {
    front: {
      transform: `translateX(0) scale(1)`,
      zIndex: 3,
      opacity: 1,
      filter: "none",
    },
    frontHover: {
      transform: "translateX(0) scale(1.1)",
      zIndex: 3,
      opacity: 1,
      filter: "none",
    },
    left: {
      transform: `translateX(calc(-1 * ${FAN_OFFSET})) scale(0.8) rotate(-6deg)`,
      zIndex: 1,
      opacity: 0.5,
      filter: "brightness(0.7)",
    },
    right: {
      transform: `translateX(${FAN_OFFSET}) scale(0.8) rotate(6deg)`,
      zIndex: 1,
      opacity: 0.5,
      filter: "brightness(0.7)",
    },
  };

  return (
    <div className="neu-raised rounded-3xl px-5 pt-3 pb-2 w-full h-full flex flex-col">
      <h3
        className="text-xs font-display font-bold tracking-[0.2em] uppercase mb-1 text-center"
        style={{ color: "var(--ucla-blue)" }}
      >
        Currently Into…
      </h3>
      {/* Size container: on the desktop grid the card can be short, so the photos scale to its height. */}
      <div className="relative min-h-[140px] desk:min-h-0 flex-1 flex items-center justify-center [container-type:size]">
        {interests.map((item, i) => {
          const pos = getPosition(i);
          return (
            <button
              key={item.id}
              onClick={() => setActiveIndex(i)}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="interest-card absolute w-[min(100px,69cqh)] h-[min(130px,90cqh)] rounded-xl overflow-hidden border-0 p-0 bg-transparent"
              style={{
                ...positionStyles[pos === "front" && hoveredIndex === i ? "frontHover" : pos],
                transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                cursor: pos === "front" ? "default" : "pointer",
              }}
            >
              <Image
                src={item.imageSrc}
                alt={item.id}
                fill
                className="object-cover rounded-xl"
                sizes="100px"
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
