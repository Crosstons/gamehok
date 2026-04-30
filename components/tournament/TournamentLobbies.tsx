"use client";

import { useState } from "react";

const rounds = [
  {
    label: "Round 1",
    lobbies: Array.from({ length: 6 }, (_, index) => `Lobby ${index + 1}`),
  },
  {
    label: "Round 2",
    lobbies: Array.from({ length: 6 }, (_, index) => `Lobby ${index + 1}`),
  },
  {
    label: "Round 3",
    lobbies: Array.from({ length: 12 }, (_, index) => `Lobby ${index + 1}`),
  },
] as const;

function LobbyClockIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      fill="none"
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="w-4 sm:w-6 h-auto mr-1"
    >
      <path fill="#FCEA2B" d="M7.978 14.01a6.008 6.008 0 1 0 0-12.015 6.008 6.008 0 0 0 0 12.016" />
      <path fill="#fff" d="M8 12.869a4.86 4.86 0 1 0 0-9.721 4.86 4.86 0 0 0 0 9.72" />
      <path
        stroke="#000"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="0.75"
        d="M12.247 5.64a4.858 4.858 0 1 1-1.799-1.832"
      />
      <path
        stroke="#000"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="0.75"
        d="M13.986 8a6.01 6.01 0 1 1-1.17-3.565"
      />
      <path
        stroke="#000"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="0.75"
        d="m10.532 4.795 2.453-.258-.258-2.453M11.106 8.08h-3.13V4.116m0 7.864v-.854M4.7 8.079h-.68"
      />
      <path
        fill="#000"
        d="M7.976 8.91a.83.83 0 1 0 0-1.662.83.83 0 0 0 0 1.661M10.82 10.982a.329.329 0 1 0 0-.658.329.329 0 0 0 0 .658M5.13 5.822a.329.329 0 1 0 0-.658.329.329 0 0 0 0 .658M5.13 10.982a.329.329 0 1 0 0-.658.329.329 0 0 0 0 .658"
      />
    </svg>
  );
}

export function TournamentLobbies() {
  const [activeRound, setActiveRound] = useState<(typeof rounds)[number]["label"]>(() => {
    if (typeof window === "undefined") {
      return "Round 1";
    }

    return window.matchMedia("(min-width: 1024px)").matches ? "Round 3" : "Round 1";
  });

  const round = rounds.find((item) => item.label === activeRound) ?? rounds[0];

  return (
    <section className="pt-5 pb-6">
      <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto scrollbar-hide pb-4">
        {rounds.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={() => setActiveRound(item.label)}
            className={[
              "shrink-0 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium border transition-colors",
              activeRound === item.label
                ? "border-brand-primary text-brand-primary bg-transparent shadow-[0_0_0_1px_rgba(1,167,75,0.25)_inset]"
                : "border-transparent bg-[#3B4640] text-text-secondary hover:text-text-primary hover:bg-[#46524C]",
            ].join(" ")}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
        {round.lobbies.map((lobbyName) => (
          <article
            key={lobbyName}
            className="rounded-lg border border-border-subtle bg-bg-overlay px-4 py-3.5 sm:px-5 sm:py-4 min-h-22.5"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="text-sm sm:text-base font-semibold text-text-primary">{lobbyName}</h3>
              <button
                type="button"
                className="text-[11px] sm:text-xs font-semibold uppercase tracking-wide text-brand-primary hover:text-brand-neon transition-colors whitespace-nowrap"
              >
                View Participants
              </button>
            </div>

            <div className="flex items-center text-sm sm:text-base text-text-primary/90 leading-tight">
              <LobbyClockIcon />
              <span>Yet to be scheduled</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
