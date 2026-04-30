"use client";

import { useState } from "react";
import { TournamentHeader }    from "@/components/tournament/TournamentHeader";
import { TournamentInfo }      from "@/components/tournament/TournamentInfo";
import { TournamentTabs, type Tab } from "@/components/tournament/TournamentTabs";
import { TournamentDetails }   from "@/components/tournament/TournamentDetails";
import { TournamentRounds }    from "@/components/tournament/TournamentRounds";
import { TournamentHowToJoin } from "@/components/tournament/TournamentHowToJoin";
import { TournamentLobbies }   from "@/components/tournament/TournamentLobbies";
import { TournamentOrganiser } from "@/components/tournament/TournamentOrganiser";
import { TournamentPrizePool } from "@/components/tournament/TournamentPrizePool";
import { TournamentCard }      from "@/components/home/TournamentCard";
import { featuredTournaments } from "@/data/home";

export default function TournamentDetailPage() {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");

  return (
    <>
      <div className="min-h-screen bg-bg-base pb-20">

        {/* Cover — full width */}
        <TournamentHeader />

        {/* Info + tabs — full width */}
        <div className="lg:px-6 lg:pt-4">
          <TournamentInfo />
          <TournamentTabs active={activeTab} onChange={setActiveTab} />
        </div>

        {/* Two-column content */}
        <div className="lg:flex lg:gap-6 lg:px-6 lg:pt-6">

          {/* Main column */}
          <div className="flex-1 min-w-0">
            {activeTab === "Overview" && (
              <div className="px-4 lg:px-0 flex flex-col gap-8 pt-5 pb-6">
                <TournamentDetails />
                <TournamentRounds />
                <TournamentHowToJoin />

                <section className="lg:hidden">
                  <TournamentPrizePool />
                </section>

                <section className="lg:hidden">
                  <TournamentOrganiser />
                </section>

                <section>
                  <h2 className="text-base font-bold text-text-primary mb-3">More tournaments for you</h2>
                  <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide -mx-4 px-4">
                    {featuredTournaments.map((t) => (
                      <TournamentCard key={t.id} tournament={t} />
                    ))}
                  </div>
                </section>
              </div>
            )}

            {activeTab === "Lobbies" && <TournamentLobbies />}

            {activeTab !== "Overview" && activeTab !== "Lobbies" && (
              <div className="px-4 lg:px-0 pt-10 flex items-center justify-center text-text-secondary text-sm">
                {activeTab} content coming soon
              </div>
            )}
          </div>

          {/* Right panel — desktop only (prizes + organiser, no join button) */}
          <div className="hidden lg:flex lg:flex-col gap-5 w-72 shrink-0">
            <TournamentPrizePool />
            <section>
              <h2 className="text-sm font-bold text-text-primary mb-3">Organiser</h2>
              <TournamentOrganiser />
            </section>
          </div>
        </div>
      </div>

      {/* Sticky JOIN bar — replaces bottom nav, spans full width on mobile,
          offset by sidebar on desktop */}
      <div className="fixed bottom-0 left-0 right-0 lg:left-(--sidebar-width) z-40 bg-bg-base border-t border-border-subtle px-4 py-3 flex items-center justify-end">
        <button
          type="button"
          className="w-full lg:w-auto h-auto py-3.5 lg:py-2 px-4 lg:px-8 rounded-xl lg:rounded-lg bg-brand-primary text-white font-bold text-sm tracking-widest hover:bg-brand-bright transition-colors whitespace-nowrap"
        >
          JOIN TOURNAMENT
        </button>
      </div>
    </>
  );
}
