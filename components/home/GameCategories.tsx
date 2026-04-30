import Image, { StaticImageData } from "next/image";
import { games } from "@/data/home";
import bgmiImg from "@/images/bgmi-game.png";
import freeFireImg from "@/images/free-fire-game.png";
import codImg from "@/images/cod-game.png";

const imageMap: Record<string, StaticImageData> = {
  bgmi: bgmiImg,
  freefire: freeFireImg,
  cod: codImg,
};

export function GameCategories() {
  return (
    <section>
      <h2 className="text-sm font-semibold text-text-primary mb-3">
        Play Tournaments by Games
      </h2>

      {/* Mobile: 2-col grid | Desktop: single scrollable row */}
      <div className="grid grid-cols-3 gap-3 lg:flex lg:flex-row lg:gap-4 lg:overflow-x-auto lg:pb-1 scrollbar-hide">
        {games.map((game) => {
          const img = game.imageKey ? imageMap[game.imageKey] : null;
          return (
            <button
              key={game.id}
              type="button"
              className="flex flex-col items-center gap-2 group cursor-pointer"
            >
              {/* Tile */}
              <div className={`relative w-full lg:w-44 lg:shrink-0 aspect-[4/3] rounded-lg overflow-hidden ${game.gradientClass}`}>
                {img && (
                  <Image
                    src={img}
                    alt={game.name}
                    fill
                    className="object-cover"
                    sizes="(min-width: 1024px) 176px, 50vw"
                  />
                )}
                {/* Placeholder text for games without images */}
                {!img && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-base font-black text-white/20 uppercase tracking-widest text-center px-2 leading-tight">
                      {game.name}
                    </span>
                  </div>
                )}
              </div>

              {/* Label */}
              <span className="text-white text-xs font-bold uppercase tracking-wide group-hover:text-brand-neon transition-colors">
                {game.name}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
