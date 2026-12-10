"use client";

import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaLinkedinIn, FaGithub } from "react-icons/fa";
import { HiDocumentText } from "react-icons/hi";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";
import Typewriter from "./components/typewriter";
import TechStack from "./components/tech-stack";
import CurrentlyInto from "./components/currently-into";
import GitHubGraph from "./components/github-graph";
import CurrentlyBuilding from "./components/currently-building";
import CurrentlyLearning from "./components/currently-learning";
import NextStop from "./components/next-stop";
import { DESK_QUERY, NOT_DESK_QUERY } from "./lib/desk-layout";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

function Heading({ className }: { className?: string }) {
  return (
    <div className={className}>
      <h1
        className="font-display text-3xl desk:text-4xl font-bold tracking-wide"
        style={{ color: "var(--ucla-blue)" }}
      >
        Hi! I&apos;m <em className="name-gradient italic">Ethan</em>
      </h1>
      <p
        className="mt-1.5 desk:mt-2 text-base desk:text-lg tracking-wide"
        style={{ color: "var(--text-secondary)" }}
      >
        Studying CS @ UCLA
      </p>
    </div>
  );
}

const PROFILE_LINKS = [
  { href: "/resume.pdf", label: "Resume", variant: "resume-btn", Icon: HiDocumentText },
  { href: "https://www.linkedin.com/in/ethanrjin/", label: "LinkedIn", variant: "linkedin-btn", Icon: FaLinkedinIn, desktopIconSize: "text-lg" },
  { href: "https://github.com/Ethjin8", label: "GitHub", variant: "github-btn", Icon: FaGithub },
];

function ScrollIndicator() {
  return (
    <div className="scroll-indicator absolute top-full left-1/2 -translate-x-1/2 mt-3 flex flex-col items-center gap-1.5">
      <span
        className="text-[11px] font-medium tracking-[0.15em] uppercase"
        style={{ color: "var(--text-secondary)" }}
      >
        Scroll down
      </span>
      <div className="scroll-indicator-arrow">
        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
          <path
            d="M9 3v9m0 0l-3.5-3.5M9 12l3.5-3.5"
            stroke="var(--ucla-blue)"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

function ProfilePicture({ desktop, className }: { desktop?: boolean; className?: string }) {
  const size = desktop ? 260 : 180;
  return (
    <div className={className}>
      <div className={`neu-raised rounded-full ${desktop ? "p-3" : "p-2.5"}`}>
        <div className={`neu-inset rounded-full ${desktop ? "p-2" : "p-1.5"}`}>
          <Image
            src="/images/homepage/website-headshot.png"
            alt="Ethan Jin"
            width={size}
            height={size}
            priority
            className="rounded-full object-cover"
            style={{ width: size, height: size }}
          />
        </div>
      </div>
      <div className={`absolute ${desktop ? "bottom-5 gap-2.5" : "bottom-4 gap-2"} left-1/2 -translate-x-1/2 flex items-center z-20`}>
        {PROFILE_LINKS.map(({ href, label, variant, Icon, desktopIconSize = "text-xl" }) => (
          <Link
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            title={label}
            className={`profile-overlay-btn ${variant} flex items-center justify-center ${desktop ? `w-11 h-11 rounded-xl ${desktopIconSize}` : "w-9 h-9 rounded-lg text-base"}`}
          >
            <Icon />
          </Link>
        ))}
      </div>
    </div>
  );
}

function BioContent() {
  return (
    <>
      <p style={{ color: "var(--text-primary)" }} className="text-sm leading-relaxed">
        I&apos;m Ethan, a sophomore at UCLA studying <span className="bio-highlight">Computer Science</span>.
      </p>
      <p style={{ color: "var(--text-primary)" }} className="text-sm leading-relaxed mt-3">
        From sustainability to healthcare, I love developing for <span className="bio-highlight">social good</span>. I focus on building systems that scale—especially those that involve <span className="bio-highlight">applied AI/ML</span>.
      </p>
      <p style={{ color: "var(--text-primary)" }} className="text-sm leading-relaxed mt-3">
        Feel free to <span className="bio-highlight">reach out</span>, whether it&apos;s about opportunities, collaboration, or just to connect!
      </p>
    </>
  );
}

/** Line-by-line bio reveal. Lines are frozen at split time, so the plain text is restored afterwards to re-wrap on resize. */
function revealBio(bio: HTMLElement | null) {
  if (!bio) return;
  bio.classList.remove("bio-text-hidden");
  const splits = Array.from(bio.querySelectorAll("p"), (p) => SplitText.create(p, { type: "lines" }));
  gsap.fromTo(
    splits.flatMap((split) => split.lines),
    { autoAlpha: 0, y: 12 },
    {
      autoAlpha: 1,
      y: 0,
      duration: 0.5,
      stagger: { amount: 0.4 },
      ease: "power2.out",
      onComplete: () => splits.forEach((split) => split.revert()),
    }
  );
}

export default function HomePage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const bioDesktopRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(NOT_DESK_QUERY, () => {
        const adaptiveCards = gsap.utils.toArray<HTMLElement>(".adaptive-reveal");
        gsap.set(adaptiveCards, { autoAlpha: 0, y: 28 });

        adaptiveCards.forEach((card) => {
          gsap.to(card, {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          });
        });
      });

      mm.add(DESK_QUERY, () => {
        revealBio(bioDesktopRef.current);

        const cards = gsap.utils.toArray<HTMLElement>(".bento-reveal");
        gsap.set(cards, { autoAlpha: 0, y: 40 });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            pin: heroRef.current,
          },
        });

        tl.to(
          ".scroll-indicator",
          { autoAlpha: 0, y: -10, duration: 0.08, ease: "none" },
          0
        );

        tl.to(
          '[data-card="currently-into"]',
          { autoAlpha: 1, y: 0, duration: 0.15, ease: "none" },
          0.05
        );

        tl.fromTo(
          '[data-card="tech-stack"]',
          { autoAlpha: 0, x: -50, y: 0 },
          { autoAlpha: 1, x: 0, y: 0, duration: 0.15, ease: "none" },
          0.12
        );

        tl.fromTo(
          '[data-card="currently-building"]',
          { autoAlpha: 0, y: -40, x: 0 },
          { autoAlpha: 1, y: 0, x: 0, duration: 0.15, ease: "none" },
          0.28
        );

        tl.fromTo(
          '[data-card="next-stop"]',
          { autoAlpha: 0, x: 30, y: 0 },
          { autoAlpha: 1, x: 0, y: 0, duration: 0.15, ease: "none" },
          0.35
        );

        tl.fromTo(
          '[data-card="github-graph"]',
          { autoAlpha: 0, y: 50 },
          { autoAlpha: 1, y: 0, duration: 0.15, ease: "none" },
          0.48
        );

        tl.fromTo(
          '[data-card="currently-learning"]',
          { autoAlpha: 0, y: 50, x: 20 },
          { autoAlpha: 1, y: 0, x: 0, duration: 0.15, ease: "none" },
          0.58
        );

        gsap.to(".scroll-indicator-arrow", {
          y: 6,
          duration: 1,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        });
      });
    },
    { scope: containerRef }
  );

  return (
    <div ref={containerRef}>
      {/* ===== ADAPTIVE LAYOUT ===== */}
      <div className="desk:hidden px-4 sm:px-6 pt-24 pb-16">
        <div className="mx-auto flex w-full max-w-[980px] min-w-0 flex-col items-center gap-6">
          <Heading className="text-center" />

          <ProfilePicture className="relative" />

          <div className="grid w-full min-w-0 grid-cols-1 justify-items-stretch gap-5 min-[900px]:grid-cols-2 min-[900px]:items-stretch">
            <div
              className="adaptive-reveal neu-raised min-w-0 rounded-3xl p-5 sm:p-6"
            >
              <BioContent />
            </div>

            <div className="adaptive-reveal neu-raised min-w-0 rounded-3xl p-5 sm:p-6 flex min-h-[150px] items-center justify-center">
              <Typewriter />
            </div>

            <div className="adaptive-reveal min-w-0">
              <CurrentlyInto />
            </div>

            <div className="adaptive-reveal min-w-0">
              <CurrentlyBuilding />
            </div>

            <div className="adaptive-reveal min-w-0 min-[900px]:col-span-2">
              <NextStop />
            </div>

            <div className="adaptive-reveal min-w-0 min-[900px]:col-span-2">
              <TechStack />
            </div>

            <div className="adaptive-reveal min-w-0 min-h-[170px] min-[900px]:col-span-2">
              <GitHubGraph />
            </div>

            <div className="adaptive-reveal min-w-0 min-h-[170px] min-[900px]:col-span-2">
              <CurrentlyLearning />
            </div>
          </div>
        </div>
      </div>

      {/* ===== DESKTOP LAYOUT =====
          A design canvas zoomed to fill the viewport (app/lib/desk-layout.ts), so cards,
          contents and gaps scale together. */}
      <div className="hidden desk:block relative" style={{ height: "300vh" }}>
        <div ref={heroRef} className="h-screen w-full relative overflow-hidden">
          <div
            className="relative grid p-6 gap-5"
            style={
              {
                width: "var(--desk-w)",
                height: "var(--desk-h)",
                zoom: "var(--desk-scale)",
                // Mirrored around a fixed center column: ≥ the 300px profile ring, and wide enough
                // that the ~357px navbar clears Currently Into/Building.
                gridTemplateColumns: "170fr 280fr 340px 280fr 170fr",
                // Symmetric rows keep the middle band centered. Rows 2 and 4 grow equally to fit
                // the bio, so the typewriter strip stays level with the bio's center.
                gridTemplateRows: "1fr minmax(45px, auto) 190px minmax(45px, auto) 1fr",
                gridTemplateAreas: `
                  "tech into hero  build build"
                  "tech bio  hero  build build"
                  "tech bio  hero  tw    next"
                  "tech bio  hero  learn learn"
                  "tech gh   gh    learn learn"`,
              }
            }
          >
            <div className="bento-reveal min-h-0" data-card="tech-stack" style={{ gridArea: "tech" }}>
              <TechStack />
            </div>

            <div className="bento-reveal min-h-0" data-card="currently-into" style={{ gridArea: "into" }}>
              <CurrentlyInto />
            </div>

            {/* Centered between the navbar and GitHub: pt = navbar height (~54) + grid gap */}
            <div className="flex flex-col items-center justify-center gap-5 pt-[74px] z-10" style={{ gridArea: "hero" }}>
              <Heading className="text-center" />
              <div className="relative">
                <ProfilePicture desktop className="relative" />
                <ScrollIndicator />
              </div>
            </div>

            <div className="bento-reveal min-h-0" data-card="currently-building" style={{ gridArea: "build" }}>
              <CurrentlyBuilding />
            </div>

            {/* Uneven padding offsets the ragged right edge so the text reads as centered */}
            <div
              ref={bioDesktopRef}
              className="bio-text-hidden neu-raised rounded-3xl py-6 pl-[31px] pr-[25px] flex flex-col justify-center"
              style={{ gridArea: "bio" }}
            >
              <BioContent />
            </div>

            <div className="neu-raised rounded-3xl p-6 flex items-center justify-center min-h-0" style={{ gridArea: "tw" }}>
              <Typewriter />
            </div>

            <div className="bento-reveal min-h-0" data-card="next-stop" style={{ gridArea: "next" }}>
              <NextStop />
            </div>

            <div className="bento-reveal min-h-0" data-card="github-graph" style={{ gridArea: "gh" }}>
              <GitHubGraph />
            </div>

            <div className="bento-reveal min-h-0" data-card="currently-learning" style={{ gridArea: "learn" }}>
              <CurrentlyLearning />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
