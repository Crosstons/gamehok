import Link from "next/link";
import { battles } from "@/data/home";
import { BattleCard } from "./BattleCard";

export function CompeteInBattles() {
  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-semibold text-text-primary">Compete in Battles</h2>
        <Link href="/#" className="text-xs font-medium text-brand-primary hover:text-brand-neon transition-colors">
          VIEW ALL
        </Link>
      </div>

      <div className="flex gap-6 overflow-x-auto pb-1 scrollbar-hide">
        {battles.map((battle) => (
          <BattleCard key={battle.id} battle={battle} />
        ))}
      </div>
    </section>
  );
}
