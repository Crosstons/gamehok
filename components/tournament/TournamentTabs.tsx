"use client";

export const TABS = ["Overview", "Participants", "Lobbies", "Leaderboard", "Rules"] as const;
export type Tab = typeof TABS[number];

interface TournamentTabsProps {
  active: Tab;
  onChange: (tab: Tab) => void;
}

export function TournamentTabs({ active, onChange }: TournamentTabsProps) {
  return (
    <div className="mt-2 mb-4 px-4 lg:px-0 flex border-b border-border-subtle">
      {TABS.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onChange(tab)}
          className={[
            "flex-1 lg:flex-none lg:px-5 py-2.5 text-sm font-medium transition-colors rounded-t-lg whitespace-nowrap",
            active === tab
              ? "tab-active-bg text-brand-primary border-b-2 border-brand-primary"
              : "text-text-secondary hover:text-text-primary",
          ].join(" ")}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
