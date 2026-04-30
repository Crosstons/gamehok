import Link from "next/link";
import { highlights } from "@/data/home";
import { HighlightCard } from "./HighlightCard";

export function GameHighlights() {
  return (
    <aside className="w-full lg:flex lg:flex-col lg:h-full">
      {/* Header — sticky at top */}
      <div className="flex items-center justify-between p-4 lg:p-5 lg:pb-3 shrink-0">
        <h2 className="text-sm font-semibold text-text-primary">Game Highlights</h2>
        <Link href="/highlights" className="text-xs font-medium text-brand-primary hover:text-brand-neon transition-colors">
          View All
        </Link>
      </div>

      {/* Mobile: horizontal scroll | Desktop: own vertical scroll area */}
      <div className="flex gap-3 overflow-x-auto pb-4 px-4 scrollbar-hide lg:flex-col lg:overflow-x-visible lg:overflow-y-auto lg:px-5 lg:pb-5 lg:gap-4 lg:flex-1">
        {highlights.map((h) => (
          <HighlightCard key={h.id} highlight={h} />
        ))}
      </div>
    </aside>
  );
}
