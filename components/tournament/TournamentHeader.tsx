import Image from "next/image";
import Link from "next/link";
import coverImage from "@/images/tournament-cover.jpg";

export function TournamentHeader() {
  return (
    <div className="lg:px-6 lg:pt-6">
      {/* Desktop: back + share above the image */}
      <div className="hidden lg:flex items-center justify-between mb-4 px-0">
        <Link href="/" className="flex items-center gap-1.5 text-sm font-medium text-white hover:text-brand-neon transition-colors">
          ← Back
        </Link>
        <button type="button" aria-label="Share" className="size-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white text-base">
          ↗
        </button>
      </div>

      {/* Cover image */}
      <div className="relative w-full h-52 lg:rounded-xl lg:overflow-hidden">
        <Image src={coverImage} alt="Tournament cover" fill className="object-cover object-top" sizes="100vw" priority />
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

        {/* Mobile: back + share */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between lg:hidden">
          <Link href="/" className="size-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white text-base">
            ←
          </Link>
          <button type="button" aria-label="Share" className="size-8 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center text-white text-base">
            ↗
          </button>
        </div>

        {/* Status bar */}
        <div className="absolute bottom-0 left-0 right-0 flex items-center justify-between px-4 py-2 bg-black/50 backdrop-blur-sm text-xs text-white">
          <span>Registration Closes in <strong>2d 15h 10m</strong></span>
          <span className="flex items-center gap-1.5">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><path d="M16 11c1.66 0 2.99-1.34 2.99-3S17.66 5 16 5c-1.66 0-3 1.34-3 3s1.34 3 3 3m-8 0c1.66 0 2.99-1.34 2.99-3S9.66 5 8 5C6.34 5 5 6.34 5 8s1.34 3 3 3m0 2c-2.33 0-7 1.17-7 3.5V19h14v-2.5c0-2.33-4.67-3.5-7-3.5m8 0c-.29 0-.62.02-.97.05 1.16.84 1.97 1.97 1.97 3.45V19h6v-2.5c0-2.33-4.67-3.5-7-3.5"/></svg>
            <strong>670/800</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
