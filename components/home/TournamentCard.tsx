import Image from "next/image";
import Link from "next/link";
import { UsersIcon } from "@/components/icons";
import { Tournament } from "@/data/home";
import gsLogo from "@/public/daily_scrims/GS.png";
import coinsIcon from "@/public/coins.svg";
import coverImage from "@/images/tournament-cover.jpg";

interface TournamentCardProps {
  tournament: Tournament;
}

export function TournamentCard({ tournament }: TournamentCardProps) {
  const { title, game, mode, prizePool, entryFee, slots, organizer, status } = tournament;

  return (
    <Link href={`/tournaments/${tournament.id}`} className="w-85 shrink-0 rounded-xl bg-black overflow-hidden flex flex-col border border-bg-raised">

      {/* Cover image area */}
      <div className="relative h-42.5 w-full overflow-hidden">
        <Image
          src={coverImage}
          alt={title}
          fill
          className="object-cover object-top"
          sizes="(min-width: 1024px) 50vw, 85vw"
        />

        {/* Dark gradient at bottom */}
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/30 to-transparent" />

        {/* Top-left: status badge */}
        <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-black/80 backdrop-blur-sm text-xs font-semibold text-white">
          {status}
        </div>

        {/* Top-right: slots */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/80 backdrop-blur-sm text-xs font-semibold text-white">
          <UsersIcon size="xs" />
          <span>{slots}</span>
        </div>

        {/* Bottom: organizer label + circle */}
        <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between">
          <span className="text-xs font-semibold text-white/60 uppercase tracking-wide">
            GS Esports · Crown
          </span>
          <Image src={gsLogo} alt="GS Esports" width={40} height={40} className="rounded-full shrink-0" />
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col gap-3 px-3 pt-2.5 pb-3">
        {/* Prize row */}
        <div className="flex items-center gap-1.5 text-sm text-text-secondary">
          <span className="text-status-gold">🏆</span>
          <span>Prize Pool -</span>
          <span className="font-bold text-text-primary">{prizePool.toLocaleString()}</span>
          <Image src={coinsIcon} alt="coins" width={14} height={14} />
        </div>

        {/* Title */}
        <h3 className="text-xl font-bold text-text-primary leading-tight">{title}</h3>

        {/* Tags */}
        <div className="flex items-center gap-2 flex-wrap">
          <Tag>{game}</Tag>
          <Tag>{mode}</Tag>
          <Tag>
            <span>{entryFee === 0 ? "Entry-Free" : `Entry-${entryFee}`}</span>
            {entryFee === 0 && <Image src={coinsIcon} alt="coins" width={12} height={12} />}
          </Tag>
        </div>
      </div>
    </Link>
  );
}

function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-bg-raised text-white text-xs font-semibold">
      {children}
    </span>
  );
}
