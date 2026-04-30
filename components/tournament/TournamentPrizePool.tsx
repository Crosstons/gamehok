import Image from "next/image";
import coinsIcon from "@/public/coins.svg";

const ranked = [
  { place: "1st Prize", amount: 1000 },
  { place: "2nd Prize", amount: 500  },
  { place: "3rd Prize", amount: 200  },
];

function TrophyIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
      <path d="M8 21h8M12 17v4M7 4H4a1 1 0 0 0-1 1v2a4 4 0 0 0 4 4h1M17 4h3a1 1 0 0 1 1 1v2a4 4 0 0 1-4 4h-1" stroke="#FCEA2B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M7 4h10v7a5 5 0 0 1-10 0V4Z" stroke="#FCEA2B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
      <path d="M9 21h6" stroke="#FCEA2B" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>
  );
}

export function TournamentPrizePool() {
  return (
    <section>
      <h2 className="text-sm font-bold text-text-primary mb-3">Prize pool</h2>
      <div className="rounded-xl bg-bg-raised border border-border-subtle overflow-hidden">
        {/* Total row — darker bg */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-border-subtle" style={{background: 'linear-gradient(270deg, #4D5A53 0%, #182920 100%)'}}>
          <span className="text-sm font-bold text-text-primary">Total Tournament Prize</span>
          <div className="flex items-center gap-1.5">
            <span className="text-sm font-bold text-text-primary">2000</span>
            <Image src={coinsIcon} alt="coins" width={14} height={14} />
          </div>
        </div>
        {/* Ranked rows */}
        <div className="flex flex-col divide-y divide-border-subtle">
          {ranked.map(({ place, amount }) => (
            <div key={place} className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-2">
                <TrophyIcon />
                <span className="text-sm text-text-secondary">{place}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="text-sm font-semibold text-text-primary">{amount}</span>
                <Image src={coinsIcon} alt="coins" width={14} height={14} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
