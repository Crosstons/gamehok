import Image from "next/image";
import { Avatar } from "./Avatar";
import { BellIcon } from "../icons";
import ticketIcon from "@/public/ticket.svg";
import coinsIcon from "@/public/coins.svg";

interface NavbarProps {
  userAvatarSrc?: string;
  userName?: string;
  tickets?: number | string;
  coins?: number | string;
}

function Navbar({ userAvatarSrc, userName = "Player", tickets = 341, coins = "3.4k" }: NavbarProps) {
  return (
    <header className="fixed top-0 right-0 left-0 lg:left-(--sidebar-width) z-40 h-(--navbar-height) bg-bg-base border-b border-border-subtle">
      <div className="flex items-center justify-between h-full px-4 lg:px-6">

        <div className="relative flex items-center lg:hidden">
          <Avatar src={userAvatarSrc} fallback={userName} size="sm" />
          <div className="absolute -bottom-1 -right-1 size-4 rounded-full bg-brand-primary flex items-center justify-center">
            <svg width="8" height="7" viewBox="0 0 8 7" fill="none">
              <rect y="0" width="8" height="1.2" rx="0.6" fill="white"/>
              <rect y="2.9" width="8" height="1.2" rx="0.6" fill="white"/>
              <rect y="5.8" width="8" height="1.2" rx="0.6" fill="white"/>
            </svg>
          </div>
        </div>

        <div className="flex items-center gap-3 ml-auto">
          <div className="hidden lg:flex items-center gap-0 bg-brand-primary rounded-pill overflow-hidden">
            <div className="flex items-center gap-1.5 px-3 py-1">
              <Image src={ticketIcon} alt="Tickets" width={16} height={16} className="shrink-0" />
              <span className="text-xs font-semibold text-white">{tickets}</span>
            </div>
            <div className="w-px h-4 bg-white/30 shrink-0" />
            <div className="flex items-center gap-1.5 px-3 py-1">
              <Image src={coinsIcon} alt="Coins" width={16} height={16} className="shrink-0" />
              <span className="text-xs font-semibold text-white">{coins}</span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 bg-brand-primary rounded-pill px-3 py-1 lg:hidden">
            <Image src={coinsIcon} alt="Coins" width={16} height={16} className="shrink-0" />
            <span className="text-xs font-semibold text-white">{coins}</span>
          </div>

          <button type="button" aria-label="Notifications" className="text-text-primary hover:text-brand-neon transition-colors">
            <BellIcon size="md" />
          </button>

          <div className="hidden lg:block w-px h-6 bg-border-subtle shrink-0" />

          <div className="hidden lg:flex items-center gap-2">
            <Avatar src={userAvatarSrc} fallback={userName} size="sm" />
            <span className="text-sm font-medium text-text-primary">{userName}</span>
          </div>
        </div>

      </div>
    </header>
  );
}

export { Navbar };
export type { NavbarProps };
