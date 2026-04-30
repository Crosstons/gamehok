import Link from "next/link";
import { featuredTournaments } from "@/data/home";
import { TournamentCard } from "./TournamentCard";

export function FeaturedTournaments() {
  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-text-primary">Featured Tournaments</h2>
        <Link href="/tournaments" className="text-xs font-medium text-brand-primary hover:text-brand-neon transition-colors">
          VIEW ALL
        </Link>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-1 scrollbar-hide">
        {featuredTournaments.map((t) => (
          <TournamentCard key={t.id} tournament={t} />
        ))}
      </div>
    </section>
  );
}
