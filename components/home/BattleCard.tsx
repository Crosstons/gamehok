import Image from "next/image";
import Link from "next/link";
import { Battle } from "@/data/home";

interface BattleCardProps {
  battle: Battle;
}

export function BattleCard({ battle }: BattleCardProps) {
  const { title, organizerFullName, logoUrl, description } = battle;

  return (
    <div className="shrink-0 w-64 lg:w-72 rounded-2xl gradient-sidebar-item p-6 flex flex-col items-center gap-4 text-center">

      {/* Organizer logo */}
      <div className="size-20 rounded-full overflow-hidden shrink-0 border-2 border-white/10 bg-black">
        <Image src={logoUrl} alt={organizerFullName} width={80} height={80} className="object-cover w-full h-full" />
      </div>

      {/* Title + organizer name */}
      <div className="flex flex-col gap-1">
        <h3 className="text-lg font-bold text-text-primary">{title}</h3>
        <span className="text-xs text-text-secondary">{organizerFullName}</span>
      </div>

      {/* Description */}
      <p className="text-sm text-text-secondary leading-relaxed flex-1">
        {description}
      </p>

      {/* CTA */}
      <Link
        href="/#"
        className="flex items-center gap-1 text-sm font-semibold text-brand-primary hover:text-brand-neon transition-colors"
      >
        Explore scrims <span aria-hidden>›</span>
      </Link>
    </div>
  );
}
