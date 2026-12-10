"use client";

import { useId, useState } from "react";
import Image from "next/image";
import { SiMeta } from "react-icons/si";
import type { IconType } from "react-icons";

interface BulletPoint {
  /** `**bold**` segments render as <strong>. */
  text: string;
  link?: { text: string; href: string };
}

type Logo =
  | { src: string; alt: string; size: number }
  /** For orgs without a logo file: a brand icon from react-icons, optionally with a
   *  partner badge in the bottom-right corner (e.g. Meta + MLH Fellowship). */
  | { icon: IconType; color: string; label: string; badge?: { src: string; alt: string } };

interface Experience {
  logo: Logo;
  company: string;
  role: string;
  dates: string;
  summary: string;
  bullets: BulletPoint[];
}

// Resume entries first, in public/resume.pdf order and wording; site-only entries after.
const experiences: Experience[] = [
  {
    logo: { src: "/images/experience/mdd-lab-logo.png", alt: "Materials Design Through Dynamics Lab", size: 80 },
    company: "Materials Design Through Dynamics Lab @ UCLA",
    role: "Machine Learning Engineer Intern",
    dates: "Jun. 2026 – Sept. 2026",
    summary:
      "Trained 100+ PyTorch CNNs to predict phase existence during reactions at a mean 98% F1, scaled across a university HPC cluster.",
    bullets: [
      {
        text: "Trained **100+ CNN classifiers** in PyTorch to predict phase existence during reactions, reaching a **mean 98% F1** classification score",
      },
      {
        text: "Built a parallelized synthetic data generator, producing **10K+ auto-labeled reaction samples** to eliminate manual data annotation",
      },
      {
        text: "Scaled training to a university HPC cluster with parallel job scheduling, cutting total training time **10×** across 16-core nodes",
      },
      {
        text: "Selected as **1 of 4 students** from a 44-student cohort to present research results to the UCLA Engineering Dean's Executive Board",
      },
    ],
  },
  {
    logo: {
      icon: SiMeta,
      color: "#0866FF",
      label: "Meta",
      badge: { src: "/images/experience/mlh-fellowship-mark.svg", alt: "MLH Fellowship" },
    },
    company: "Meta x Major League Hacking",
    role: "Software Engineering Fellow",
    dates: "Jun. 2026 – Sept. 2026",
    summary:
      "Production Engineering fellow (<2.5% acceptance): built a containerized monitoring service for 40 websites with Prometheus and Grafana.",
    bullets: [
      {
        text: "Selected for the Production Engineering track (**<2.5% acceptance rate**), studying SRE and DevOps under Meta engineer mentorship",
      },
      {
        text: "Developing a containerized monitoring service on a Linux VM that probes **40 websites** in parallel, running at **30s per cycle**",
      },
      {
        text: "Notifying site owners via Discord webhook alerts after **90s of downtime**, limited to one alert per site every 15 minutes",
      },
      {
        text: "Tracking the service's health in Prometheus and Grafana against a **99.5% uptime target**, allowing 3.6 hours of downtime monthly",
      },
    ],
  },
  {
    logo: { src: "/images/experience/rehs_logo.png", alt: "SDSC", size: 48 },
    company: "San Diego Supercomputer Center",
    role: "Software Engineering Intern",
    dates: "Jun. 2023 – Aug. 2024",
    summary:
      "Built Python tooling to automate installation workflows and rank software usage on the Expanse supercomputer.",
    bullets: [
      {
        text: "Automated installation workflows with Python scripts by processing **150+ system dependency files** on the Expanse supercomputer",
        link: {
          text: "(project presentation)",
          href: "https://docs.google.com/presentation/d/1-1d2MG9vXZXKiK2H7ER2NWmSVbiMt40v/edit?slide=id.p1#slide=id.p1",
        },
      },
      {
        text: "Built a Pandas/argparse CLI tool, parsing and visualizing **~13M lines** across **60+ module logs** to rank software and user usage",
        link: {
          text: "(project presentation)",
          href: "https://docs.google.com/presentation/u/1/d/1SZSHN_lNp8_bxzvU3WAFB3IY7McgDpLM/edit?slide=id.p1#slide=id.p1",
        },
      },
      {
        text: "**Exposed a time-tracking error** in the original module logging program, improving system-wide data collection accuracy",
      },
    ],
  },
  {
    logo: { src: "/images/experience/acm-logo.png", alt: "ACM @ UCLA", size: 48 },
    company: "Association for Computing Machinery @ UCLA",
    role: "Software Engineer",
    dates: "Oct. 2025 – Present",
    summary:
      "Maintaining ACM's website for 3,500+ members with Next.js and React: MongoDB migration, REST APIs, and role-based auth.",
    bullets: [
      {
        text: "Supporting a community of **3,500+ members & event attendees** by maintaining ACM's primary website with Next.js and React",
      },
      {
        text: "Migrated internship applications to MongoDB by writing new schemas, enabling scalable querying across **400+ applications** per cycle",
      },
      {
        text: "Built out REST API endpoints for committee management with role-based auth and rate limiting **(100 req/15 min)**",
      },
    ],
  },
  {
    logo: { src: "/images/experience/map_logo.png", alt: "UCSD MAP", size: 80 },
    company: "UCSD Mentor Assistance Program",
    role: "IT Services Intern",
    dates: "Oct. 2022 – May 2024",
    summary:
      "Learned mobile development through weekly stand-ups, built features for UCSD's official app and shipped ClassTime and Cartelligence.",
    bullets: [
      {
        text: "Learned mobile computing by developing various projects through weekly stand-up meetings alongside other interns",
      },
      {
        text: "Built **6+ features** for UCSD's official mobile app to improve accessibility & data flow for users with audiovisual impairments",
      },
      {
        text: "Developed **ClassTime**, a time-tracking scheduler app aiming to enhance student productivity",
      },
      {
        text: "Utilized Google's Gemini LLM to create **Cartelligence**, an AI-based grocery shopping web application",
      },
    ],
  },
];

function renderBulletText(bullet: BulletPoint) {
  const parts = bullet.text.split(/\*\*(.*?)\*\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <strong key={i}>{part}</strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
      {bullet.link && (
        <>
          {" "}
          <a
            href={bullet.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="underline"
            style={{ color: "var(--ucla-blue)" }}
          >
            {bullet.link.text}
          </a>
        </>
      )}
    </>
  );
}

function ExperienceLogo({ logo }: { logo: Logo }) {
  if ("src" in logo) {
    return (
      <Image
        src={logo.src}
        alt={logo.alt}
        width={logo.size}
        height={logo.size}
        className="object-contain max-h-[52px] w-auto"
      />
    );
  }
  return (
    <span
      className="relative flex items-center justify-center w-[52px] h-[52px]"
      role="img"
      aria-label={logo.badge ? `${logo.label} and ${logo.badge.alt}` : logo.label}
    >
      <logo.icon size={40} color={logo.color} aria-hidden />
      {logo.badge && (
        <Image
          src={logo.badge.src}
          alt=""
          width={22}
          height={22}
          unoptimized
          className="absolute bottom-0 right-0 w-[22px] h-[22px] rounded-[6px]"
          // Page-colored ring separates the badge from the logo in both themes.
          style={{ boxShadow: "0 0 0 2px var(--background)" }}
        />
      )}
    </span>
  );
}

// Card state machine: collapsed <-> expanded. Clicking anywhere on the card toggles,
// except on links inside it. The chevron is a real <button> for keyboard/screen readers.
function ExperienceCard({ exp }: { exp: Experience }) {
  const [expanded, setExpanded] = useState(false);
  const bulletsId = useId();

  return (
    <div
      className="neu-raised rounded-2xl p-4 sm:p-6 cursor-pointer transition-all duration-700 ease-in-out"
      data-state={expanded ? "expanded" : "collapsed"}
      onClick={(e) => {
        if ((e.target as HTMLElement).closest("a")) return;
        setExpanded((v) => !v);
      }}
    >
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
        <div className="flex items-center gap-3">
          <div className="w-[52px] h-[52px] shrink-0 flex items-center justify-center overflow-visible">
            <ExperienceLogo logo={exp.logo} />
          </div>
          <div className="flex-1 min-w-0">
            <h2
              className="text-sm sm:text-base font-bold leading-tight"
              style={{ color: "var(--text-primary)" }}
            >
              {exp.company}
            </h2>
            <p
              className="text-xs sm:text-sm mt-0.5"
              style={{ color: "var(--ucla-blue)" }}
            >
              {exp.role}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 ml-[64px] sm:ml-auto shrink-0">
          <span
            className="text-xs neu-inset rounded-full px-3 py-1"
            style={{ color: "var(--ucla-blue)" }}
          >
            {exp.dates}
          </span>
          {/* No onClick: the click bubbles to the card, which toggles. */}
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={bulletsId}
            aria-label={`${expanded ? "Hide" : "Show"} details for ${exp.company}`}
            className="rounded-full p-0.5 cursor-pointer"
          >
            <svg
              aria-hidden
              className={`w-4 h-4 transition-transform duration-500 ${expanded ? "rotate-180" : ""}`}
              style={{ color: "var(--text-secondary)" }}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
      </div>

      <div
        className="grid transition-[grid-template-rows] ease-in-out mt-3"
        style={{
          gridTemplateRows: expanded ? "0fr" : "1fr",
          transitionDuration: expanded ? "400ms" : "500ms",
        }}
      >
        <div className="overflow-hidden" inert={expanded}>
          <p
            className="text-xs sm:text-sm leading-relaxed"
            style={{ color: "var(--text-secondary)" }}
          >
            {exp.summary}
          </p>
        </div>
      </div>

      <div
        className="grid transition-[grid-template-rows] ease-in-out"
        style={{
          gridTemplateRows: expanded ? "1fr" : "0fr",
          transitionDuration: expanded ? "500ms" : "400ms",
        }}
      >
        <div className="overflow-hidden" id={bulletsId} inert={!expanded}>
          <ul className="flex flex-col gap-2.5 ml-1 mt-4">
            {exp.bullets.map((bullet, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span
                  className="mt-[7px] w-[6px] h-[6px] rounded-full shrink-0"
                  style={{ backgroundColor: "var(--ucla-blue)" }}
                />
                <span
                  className="text-xs sm:text-sm leading-relaxed"
                  style={{ color: "var(--text-primary)" }}
                >
                  {renderBulletText(bullet)}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default function ExperiencePage() {
  return (
    <main className="site-zoom max-w-[900px] mx-auto px-4 sm:px-6 pt-24 pb-16">
      <h1
        className="text-2xl sm:text-3xl font-display italic mb-8"
        style={{ color: "var(--ucla-blue)" }}
      >
        Experience
      </h1>

      <div className="flex flex-col gap-6">
        {experiences.map((exp) => (
          <ExperienceCard key={exp.company} exp={exp} />
        ))}
      </div>
    </main>
  );
}
