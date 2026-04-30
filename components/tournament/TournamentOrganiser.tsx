import Image from "next/image";
import gsLogo from "@/public/daily_scrims/GS.png";

export function TournamentOrganiser() {
  return (
    <div className="rounded-xl bg-bg-raised border border-border-subtle overflow-hidden">
      {/* Header strip */}
      <div className="px-4 py-2.5 border-b border-border-subtle" style={{background: 'linear-gradient(270deg, #4D5A53 0%, #182920 100%)'}}>
        <span className="text-[11px] text-text-secondary">
          Organiser&apos;s Details and contact
        </span>
      </div>
      {/* Content */}
      <div className="px-4 py-4 flex flex-col gap-2.5">
        <div className="flex items-center gap-3">
          <Image src={gsLogo} alt="GS Esports" width={36} height={36} className="rounded-full" />
          <span className="text-sm font-bold text-text-primary uppercase tracking-wide">GS Esports</span>
        </div>
        <div className="flex items-center gap-2 text-xs text-text-secondary">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
          </svg>
          <span>Support@gsesports.com</span>
        </div>
      </div>
    </div>
  );
}
