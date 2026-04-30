import { SocialStarBanner } from "@/components/home/SocialStarBanner";
import { FeaturedTournaments } from "@/components/home/FeaturedTournaments";
import { GameCategories } from "@/components/home/GameCategories";
import { CompeteInBattles } from "@/components/home/CompeteInBattles";
import { GameHighlights } from "@/components/home/GameHighlights";
import { BouncyBirdBanner } from "@/components/home/BouncyBirdBanner";

export default function HomePage() {
  return (
    <div className="flex gap-0 min-h-[calc(100vh-var(--navbar-height))]">
      {/* Main feed */}
      <div className="flex-1 min-w-0 flex flex-col gap-6 p-4 lg:p-6">
        <SocialStarBanner />
        <FeaturedTournaments />
        <BouncyBirdBanner />
        <GameCategories />
        <CompeteInBattles />

        {/* Game Highlights — mobile only (below main content) */}
        <div className="lg:hidden">
          <GameHighlights />
        </div>
      </div>

      {/* Right panel — desktop only */}
      <div className="hidden lg:flex lg:flex-col self-stretch border-l border-border-subtle w-80 shrink-0">
        <GameHighlights />
      </div>
    </div>
  );
}
