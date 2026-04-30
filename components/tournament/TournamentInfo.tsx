import Image from "next/image";
import gsLogo from "@/public/daily_scrims/GS.png";

export function TournamentInfo() {
  return (
    <div className="relative px-4 pt-4 pb-3 lg:px-0 flex items-start justify-between gap-3">
      <div className="flex min-w-0 flex-col gap-1.5">
        <h1 className="text-xl font-black text-text-primary uppercase tracking-wide">
          GS Monthly Showdown
        </h1>
        <p className="text-xs font-semibold text-text-secondary uppercase tracking-wider">
          By GS Esports
        </p>
        <div className="flex items-center gap-2 mt-1">
          <Tag>BGMI</Tag>
          <Tag>Entry-Free</Tag>
        </div>
      </div>

      <Image src={gsLogo} alt="GS Esports" width={48} height={48} className="shrink-0 rounded-full border-2 border-white/10" />
    </div>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center px-2.5 py-1 rounded-sm bg-bg-raised text-white text-xs font-semibold">
      {children}
    </span>
  );
}
