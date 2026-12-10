"use client";

import { useEffect, useReducer } from "react";

const ENTRIES = [
  "software engineering.",
  "applied AI/ML.",
  "distributed systems.",
  "data science.",
  "UI/UX design.",
];

// One tick per DELAYS[phase]: typing -> holding -> deleting -> waiting -> typing (next word).
type Phase = "typing" | "holding" | "deleting" | "waiting";

interface State {
  phase: Phase;
  entryIndex: number;
  text: string;
}

const DELAYS: Record<Phase, number> = {
  typing: 80, // per character typed
  holding: 2000, // full word shown
  deleting: 40, // per character deleted
  waiting: 400, // empty, before next word
};

function tick(state: State): State {
  const entry = ENTRIES[state.entryIndex];
  switch (state.phase) {
    case "typing": {
      const text = entry.slice(0, state.text.length + 1);
      return { ...state, text, phase: text.length === entry.length ? "holding" : "typing" };
    }
    case "holding":
      return { ...state, phase: "deleting" };
    case "deleting": {
      const text = state.text.slice(0, -1);
      return { ...state, text, phase: text.length === 0 ? "waiting" : "deleting" };
    }
    case "waiting":
      return { phase: "typing", entryIndex: (state.entryIndex + 1) % ENTRIES.length, text: "" };
  }
}

const INITIAL_STATE: State = { phase: "typing", entryIndex: 0, text: "" };

export default function Typewriter() {
  const [state, dispatch] = useReducer(tick, INITIAL_STATE);

  useEffect(() => {
    const timeout = setTimeout(dispatch, DELAYS[state.phase]);
    return () => clearTimeout(timeout);
  }, [state]);

  return (
    <div className="text-center" data-phase={state.phase}>
      <p
        className="text-xl font-semibold"
        style={{ color: "var(--text-primary)" }}
      >
        I am passionate about…
      </p>
      {/* Screen readers get the full list once instead of every keystroke. */}
      <p className="sr-only">{ENTRIES.join(" ")}</p>
      <p className="text-xl font-semibold typewriter-gradient mt-1.5" aria-hidden>
        {state.text}
        <span className="typewriter-cursor">|</span>
      </p>
    </div>
  );
}
