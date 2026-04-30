"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { HomeIcon, TrophyIcon, ChatIcon, SocialIcon } from "../icons";

const tabs = [
  { label: "Home",          href: "/",            icon: HomeIcon   },
  { label: "My Tournament", href: "/tournaments",  icon: TrophyIcon },
  { label: "Social",        href: "/social",       icon: SocialIcon },
  { label: "Chat",          href: "/chat",         icon: ChatIcon   },
];

export function BottomNav() {
  const pathname = usePathname();

  // Hide on tournament detail pages — they have their own sticky CTA
  const isTournamentDetail = /^\/tournaments\/.+/.test(pathname);
  if (isTournamentDetail) return null;

  return (
    <nav className="fixed bottom-0 inset-x-0 z-50 h-18 bg-bg-base border-t border-border-subtle lg:hidden">
      <div className="grid grid-cols-4 h-full">
        {tabs.map(({ label, href, icon: Icon }) => {
          const isActive = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={[
                "relative flex flex-col items-center justify-center gap-1 text-xs font-medium transition-colors pt-3",
                isActive ? "text-brand-neon" : "text-text-secondary",
              ].join(" ")}
            >
              {isActive && (
                <>
                  <span className="ufo-saucer" aria-hidden="true" />
                  <span className="ufo-beam"   aria-hidden="true" />
                </>
              )}
              <Icon size="md" />
              <span>{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
