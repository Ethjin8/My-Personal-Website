"use client";

import { useState, useSyncExternalStore } from "react";
import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { SiDevpost } from "react-icons/si";
import { FiExternalLink, FiFileText } from "react-icons/fi";

interface ProjectLink {
  label: string;
  href: string;
  icon: "github" | "devpost" | "site" | "paper";
}

interface Project {
  name: string;
  caption: string;
  /** Omit until there's a screenshot: the project's name stands in. */
  screenshot?: { src: string; width: number; height: number };
  description: string;
  techStack: string[];
  bullets: string[];
  links: ProjectLink[];
}

// Resume projects first (public/resume.pdf order), then the rest. Never drop projects just because the resume omits them.
const projects: Project[] = [
  {
    name: "GALAXI",
    caption: "ML platform for materials science",
    screenshot: { src: "/images/homepage/galaxi-xrd.png", width: 2574, height: 1197 },
    description:
      "An AI platform that helps materials scientists analyze novel substances, cutting X-ray diffraction analysis from ~2 hours to 1 minute. Co-authored the corresponding research paper.",
    techStack: ["React", "FastAPI", "SQLite", "Docker", "Cloudflare"],
    bullets: [
      "Inference across 64,000+ pre-trained neural networks, reducing analysis from ~2 hours to 1 minute",
      "Dynamic FastAPI backend with an LRU cache for model selection, cutting loading times by ~99.9%",
      "Dockerized full stack on lab servers, exposed via Cloudflare Tunnel to 300+ active users",
    ],
    links: [
      { label: "Live Site", href: "https://galaxi-xrd.com/", icon: "site" },
      { label: "Paper", href: "https://arxiv.org/abs/2609.06908", icon: "paper" },
    ],
  },
  {
    name: "Rewind",
    caption: "Film & TV backlog tracker",
    screenshot: { src: "/images/projects/rewind.png", width: 2574, height: 1265 },
    description:
      "A full-stack film/TV backlog app with TMDB discovery and streaming provider availability, built for UCLA's Software Construction course.",
    techStack: ["React", "Express.js", "MySQL", "TMDB"],
    bullets: [
      "Led a team of 4 developers building TMDB discovery and streaming availability",
      "4-table MySQL schema and 29 REST API endpoints for backlog CRUD, auth, and streaming services",
      "End-to-end JWT auth with hashing, access/refresh token rotation, and route protection middleware",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Ethjin8/Rewind", icon: "github" },
    ],
  },
  // Below: projects not on the current resume, kept on the site.
  {
    name: "Inner Circle",
    caption: "Agentic relationship management system",
    screenshot: { src: "/images/projects/inner-circle.png", width: 3022, height: 1500 },
    description:
      "An AI-powered relationship manager visualized as a constellation graph — store contacts as nodes, reach out via email and calendar automation.",
    techStack: ["React", "Vite", "Firebase", "Voyage AI", "Claude API"],
    bullets: [
      "Constellation graph network for contact visualization and outreach automation",
      "Custom LLM pipeline scoring relationship strength across 5 dimensions, under 2% error",
      "RAG retrieval with Voyage AI embeddings, batching up to 128 nodes per API call",
      "Change-aware caching cutting repeat retrieval latency from 273ms to 0.13ms",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Ethjin8/Inner-Circle", icon: "github" },
      { label: "Devpost", href: "https://devpost.com/software/inner-circle-tqavge", icon: "devpost" },
    ],
  },
  {
    name: "LegalEase",
    caption: "AI legal document assistant with voice",
    screenshot: { src: "/images/projects/legalease.png", width: 3022, height: 1500 },
    description:
      "A legal document assistant that explains content through real-time voice conversations and chat, supporting 42 languages and 3 reading levels.",
    techStack: ["Next.js", "Tailwind", "Supabase", "Gemini Live"],
    bullets: [
      "Real-time voice and chat legal explanations across 42 languages and 3 reading levels",
      "WebSocket connection to Gemini 3.1 Flash Live API with ephemeral tokens",
      "Bidirectional audio pipeline with sub-20ms latency for gapless playback",
    ],
    links: [
      { label: "GitHub", href: "https://github.com/Ethjin8/LegalEase", icon: "github" },
      { label: "Live Site", href: "https://trylegalease.vercel.app", icon: "site" },
    ],
  },
];

function BrowserMockup({ children }: { children: React.ReactNode }) {
  return (
    <div className="w-full rounded-lg overflow-hidden shadow-md" style={{ backgroundColor: "#f0f0f0" }}>
      <div className="flex items-center gap-1.5 px-3 py-2" style={{ backgroundColor: "#e0e0e0" }}>
        <span className="w-[10px] h-[10px] rounded-full" style={{ backgroundColor: "#ff5f57" }} />
        <span className="w-[10px] h-[10px] rounded-full" style={{ backgroundColor: "#febc2e" }} />
        <span className="w-[10px] h-[10px] rounded-full" style={{ backgroundColor: "#28c840" }} />
        <div className="flex-1 mx-2 rounded-sm py-0.5 px-2" style={{ backgroundColor: "#f7f7f7" }}>
          <div className="w-12 h-1.5 rounded-full" style={{ backgroundColor: "#d0d0d0" }} />
        </div>
      </div>
      <div className="overflow-hidden">{children}</div>
    </div>
  );
}

function PhoneMockup({ children }: { children: React.ReactNode }) {
  return (
    <div
      className="h-full aspect-[9/19] rounded-[24px] overflow-hidden shadow-md border-[3px] flex flex-col"
      style={{ borderColor: "#2a2a2a", backgroundColor: "#1a1a1a" }}
    >
      <div className="flex justify-center py-1.5" style={{ backgroundColor: "#1a1a1a" }}>
        <div className="w-16 h-[5px] rounded-full" style={{ backgroundColor: "#333" }} />
      </div>
      <div className="flex-1 overflow-hidden">{children}</div>
    </div>
  );
}

function LinkIcon({ type, size = 20 }: { type: ProjectLink["icon"]; size?: number }) {
  switch (type) {
    case "github":
      return <FaGithub size={size} />;
    case "devpost":
      return <SiDevpost size={size} />;
    case "site":
      return <FiExternalLink size={size} />;
    case "paper":
      return <FiFileText size={size} />;
  }
}

const HOVER_QUERY = "(hover: hover)";

function subscribeHover(onChange: () => void) {
  const mq = window.matchMedia(HOVER_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** True on pointer devices that can hover. Correct from the first client render after hydration. */
function useCanHover() {
  return useSyncExternalStore(
    subscribeHover,
    () => window.matchMedia(HOVER_QUERY).matches,
    () => false
  );
}

// Card state machine: front <-> back.
// - Hover devices: mouse enter -> back, mouse leave -> front.
// - Touch devices: tap toggles (taps on links inside the card don't).
// - Keyboard: focusing a link on the back flips to it; tabbing out flips to front.
function ProjectCard({ project }: { project: Project }) {
  const [flipped, setFlipped] = useState(false);
  const canHover = useCanHover();
  const shot = project.screenshot;

  return (
    <div
      className="group perspective-[1000px] h-[420px] sm:h-[480px] cursor-pointer"
      data-state={flipped ? "back" : "front"}
      onClick={(e) => {
        if (canHover || (e.target as HTMLElement).closest("a")) return;
        setFlipped((f) => !f);
      }}
      onMouseEnter={() => { if (canHover) setFlipped(true); }}
      onMouseLeave={() => { if (canHover) setFlipped(false); }}
      onFocus={(e) => { if (e.target.matches(":focus-visible")) setFlipped(true); }}
      onBlur={(e) => {
        const focusLeftCard = !e.currentTarget.contains(e.relatedTarget as Node | null);
        if (focusLeftCard && !e.currentTarget.matches(":hover")) {
          setFlipped(false);
        }
      }}
    >
      <div
        className="relative w-full h-full transition-transform duration-500 ease-out"
        style={{
          transformStyle: "preserve-3d",
          transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
        }}
      >
        {/* Front */}
        <div
          className="absolute inset-0 neu-raised rounded-2xl overflow-hidden flex flex-col"
          style={{ backfaceVisibility: "hidden" }}
        >
          <div className="flex-1 m-3 mb-0 rounded-xl overflow-hidden neu-inset flex items-center justify-center p-4">
            {shot && shot.height > shot.width ? (
              <PhoneMockup>
                <Image src={shot.src} alt={`${project.name} screenshot`} width={shot.width} height={shot.height} className="w-full h-full object-cover object-top" sizes="200px" />
              </PhoneMockup>
            ) : shot ? (
              <BrowserMockup>
                <Image src={shot.src} alt={`${project.name} screenshot`} width={shot.width} height={shot.height} className="w-full h-auto" sizes="380px" />
              </BrowserMockup>
            ) : (
              <span
                className="font-display italic text-3xl opacity-60"
                style={{ color: "var(--ucla-blue)" }}
              >
                {project.name}
              </span>
            )}
          </div>
          <div className="p-4 text-center">
            <h3
              className="text-lg font-bold"
              style={{ color: "var(--text-primary)" }}
            >
              {project.name}
            </h3>
            <p
              className="text-xs mt-1"
              style={{ color: "var(--text-secondary)" }}
            >
              {project.caption}
            </p>
          </div>
        </div>

        {/* Back */}
        <div
          className="absolute inset-0 glass-card rounded-2xl p-4 sm:p-6 flex flex-col items-center justify-between gap-3 sm:gap-6 overflow-hidden"
          style={{
            backfaceVisibility: "hidden",
            transform: "rotateY(180deg)",
          }}
        >
          {/* Section 1: Text */}
          <div className="min-h-0 overflow-y-auto">
            <h3
              className="text-base sm:text-lg font-bold text-center mb-2 sm:mb-3"
              style={{ color: "var(--ucla-blue)" }}
            >
              {project.name}
            </h3>
            <p
              className="text-xs sm:text-sm leading-relaxed mb-2 sm:mb-3"
              style={{ color: "var(--text-primary)" }}
            >
              {project.description}
            </p>
            <ul className="flex flex-col gap-1 sm:gap-1.5">
              {project.bullets.map((bullet, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span
                    className="mt-[5px] sm:mt-[6px] w-[5px] h-[5px] rounded-full shrink-0"
                    style={{ backgroundColor: "var(--ucla-blue)" }}
                  />
                  <span
                    className="text-[11px] sm:text-xs leading-relaxed"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {bullet}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section 2: Links */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 shrink-0">
            {project.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-pill rounded-full px-4 py-2 sm:px-5 sm:py-2.5 flex items-center gap-2 sm:gap-2.5 hover:scale-[1.03] active:scale-[0.97] transition-transform"
                style={{ color: "var(--ucla-blue)" }}
              >
                <LinkIcon type={link.icon} size={16} />
                <span className="text-xs sm:text-sm font-semibold">{link.label}</span>
              </a>
            ))}
          </div>

          {/* Section 3: Tech stack */}
          <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 shrink-0">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="glass-pill rounded-full px-2.5 py-0.5 sm:px-3 sm:py-1 text-[11px] sm:text-xs font-medium"
                style={{ color: "var(--ucla-blue)" }}
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ProjectsPage() {
  return (
    <main className="site-zoom max-w-[900px] mx-auto px-4 sm:px-6 pt-24 pb-16">
      <h1
        className="text-2xl sm:text-3xl font-display italic mb-8"
        style={{ color: "var(--ucla-blue)" }}
      >
        Projects
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {projects.map((project) => (
          <ProjectCard key={project.name} project={project} />
        ))}
      </div>
    </main>
  );
}
