"use client";

import { useEffect, useState } from "react";

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface ContributionData {
  total: { lastYear: number };
  contributions: ContributionDay[];
}

// Fetch state machine: loading -> ready | error. Each state renders its own view.
type FetchState =
  | { status: "loading" }
  | { status: "ready"; data: ContributionData }
  | { status: "error" };

const GITHUB_USER = "Ethjin8";
const GITHUB_PROFILE = `https://github.com/${GITHUB_USER}`;
const CONTRIBUTIONS_API = `https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=last`;

const LEVEL_COLORS = [
  "var(--shadow-dark)",
  "#8BB8E8",
  "#2774AE",
  "#005587",
  "#003B5C",
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function isContributionData(d: unknown): d is ContributionData {
  const data = d as ContributionData | null;
  return Array.isArray(data?.contributions) && typeof data?.total?.lastYear === "number";
}

function useContributions(): FetchState {
  const [state, setState] = useState<FetchState>({ status: "loading" });

  useEffect(() => {
    const controller = new AbortController();
    fetch(CONTRIBUTIONS_API, { signal: controller.signal })
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((data: unknown) => {
        if (!isContributionData(data)) throw new Error("Unexpected response");
        setState({ status: "ready", data });
      })
      .catch(() => {
        // Unmount aborts are not failures.
        if (!controller.signal.aborted) setState({ status: "error" });
      });
    return () => controller.abort();
  }, []);

  return state;
}

function buildWeeks(contributions: ContributionDay[]) {
  const weeks: ContributionDay[][] = [];
  let currentWeek: ContributionDay[] = [];

  for (const day of contributions) {
    const dow = new Date(day.date + "T00:00:00").getDay();
    if (dow === 0 && currentWeek.length > 0) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
    currentWeek.push(day);
  }
  if (currentWeek.length > 0) weeks.push(currentWeek);
  return weeks;
}

function getMonthLabels(weeks: ContributionDay[][]) {
  const labels: { label: string; col: number }[] = [];
  let lastMonth = -1;

  for (let i = 0; i < weeks.length; i++) {
    const firstDay = weeks[i][0];
    const month = new Date(firstDay.date + "T00:00:00").getMonth();
    if (month !== lastMonth) {
      labels.push({ label: MONTHS[month], col: i });
      lastMonth = month;
    }
  }
  return labels;
}

export default function GitHubGraph() {
  const state = useContributions();
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  if (state.status !== "ready") {
    return (
      <div
        data-status={state.status}
        className="neu-raised rounded-2xl px-4 py-2.5 w-full h-full flex flex-col items-center justify-center gap-1.5"
      >
        <div
          className="text-[9px] tracking-wider uppercase"
          style={{ color: "var(--text-secondary)" }}
          role={state.status === "error" ? "status" : undefined}
        >
          {state.status === "loading" ? "Loading contributions…" : "Couldn’t load contributions"}
        </div>
        {state.status === "error" && (
          <a
            href={GITHUB_PROFILE}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] font-semibold underline"
            style={{ color: "var(--ucla-blue)" }}
          >
            View on GitHub
          </a>
        )}
      </div>
    );
  }

  const { data } = state;
  const weeks = buildWeeks(data.contributions);
  const monthLabels = getMonthLabels(weeks);
  const cellSize = 9;
  const cellGap = 2;
  const step = cellSize + cellGap;
  const labelOffsetX = 24;
  const labelOffsetY = 12;
  const svgWidth = weeks.length * step + labelOffsetX;
  const svgHeight = 7 * step + labelOffsetY;

  return (
    <div data-status="ready" className="neu-raised rounded-2xl px-4 py-2.5 w-full h-full flex flex-col">
      <div className="flex items-baseline justify-between mb-1">
        <h3
          className="text-xs font-display font-bold tracking-[0.2em] uppercase"
          style={{ color: "var(--ucla-blue)" }}
        >
          GitHub
        </h3>
        <span
          className="text-[10px] font-medium"
          style={{ color: "var(--text-secondary)" }}
        >
          {data.total.lastYear} Contributions (Public)
        </span>
      </div>

      <div className="flex-1 flex items-center justify-center overflow-hidden">
        <svg
          viewBox={`0 0 ${svgWidth} ${svgHeight}`}
          className="h-full w-auto block not-desk:h-auto not-desk:w-full"
        >
          {monthLabels.map((m) => (
            <text
              key={m.label + m.col}
              x={m.col * step + labelOffsetX}
              y={9}
              fill="var(--text-secondary)"
              fontSize={8}
              fontFamily="inherit"
            >
              {m.label}
            </text>
          ))}

          {["Mon", "Wed", "Fri"].map((day, i) => (
            <text
              key={day}
              x={0}
              y={labelOffsetY + (i * 2 + 1) * step + cellSize * 0.7}
              fill="var(--text-secondary)"
              fontSize={7}
              fontFamily="inherit"
            >
              {day}
            </text>
          ))}

          {weeks.map((week, wi) =>
            week.map((day) => {
              const dow = new Date(day.date + "T00:00:00").getDay();
              return (
                <rect
                  key={day.date}
                  x={wi * step + labelOffsetX}
                  y={dow * step + labelOffsetY}
                  width={cellSize}
                  height={cellSize}
                  rx={2}
                  fill={LEVEL_COLORS[day.level]}
                  onMouseEnter={() => setHoveredDay(day)}
                  onMouseLeave={() => setHoveredDay(null)}
                  style={{ cursor: "pointer" }}
                />
              );
            })
          )}
        </svg>
      </div>

      <div className="flex items-center justify-between mt-1 h-[18px]">
        <span
          className={`rounded-full px-2.5 py-0.5 text-[9px] transition-opacity duration-150 ${
            hoveredDay ? "glass-tooltip opacity-100" : "opacity-0"
          }`}
          style={{ color: "var(--text-primary)" }}
        >
          {hoveredDay
            ? `${hoveredDay.count} contribution${hoveredDay.count !== 1 ? "s" : ""} on ${new Date(
                hoveredDay.date + "T00:00:00"
              ).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}`
            : " "}
        </span>
        <div className="flex items-center gap-0.5">
          <span
            className="text-[8px] mr-0.5"
            style={{ color: "var(--text-secondary)" }}
          >
            Less
          </span>
          {LEVEL_COLORS.map((color, i) => (
            <div
              key={i}
              className="rounded-sm"
              style={{ width: 8, height: 8, backgroundColor: color }}
            />
          ))}
          <span
            className="text-[8px] ml-0.5"
            style={{ color: "var(--text-secondary)" }}
          >
            More
          </span>
        </div>
      </div>
    </div>
  );
}
