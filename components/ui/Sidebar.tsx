"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface SidebarNavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
  danger?: boolean;
}

interface SidebarProps {
  topItems: SidebarNavItem[];
  bottomItems?: SidebarNavItem[];
}

function Sidebar({ topItems, bottomItems = [] }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 bottom-0 z-50 flex flex-col w-(--sidebar-width) bg-black border-r border-border-subtle">
      {/* Logo */}
      <div className="flex items-center px-5 h-(--navbar-height) shrink-0 border-b border-border-subtle">
        <Link href="/">
          <Image src="/logo.svg" alt="GameHok" width={110} height={28} priority />
        </Link>
      </div>

      <div className="flex flex-col flex-1 overflow-y-auto px-3 py-4">
        {/* Top nav items */}
        <nav className="flex flex-col gap-0.5 flex-1">
          {topItems.map((item) => (
            <SidebarItem key={item.href} item={item} isActive={pathname === item.href} />
          ))}
        </nav>

        {/* Bottom nav items */}
        {bottomItems.length > 0 && (
          <nav className="flex flex-col gap-0.5 border-t border-border-subtle pt-3">
            {bottomItems.map((item) => (
              <SidebarItem key={item.href} item={item} isActive={pathname === item.href} />
            ))}
          </nav>
        )}
      </div>
    </aside>
  );
}

function SidebarItem({ item, isActive }: { item: SidebarNavItem; isActive: boolean }) {
  return (
    <Link
      href={item.href}
      className={[
        "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-all duration-150",
        isActive
          ? "text-text-primary"
          : item.danger
          ? "text-status-danger hover:bg-status-danger/10"
          : "text-text-secondary hover:text-text-primary hover:bg-white/5",
      ].join(" ")}
      style={isActive ? { background: "linear-gradient(270deg, #4D5A53 0%, #182920 100%)" } : undefined}
    >
      <span className={["shrink-0", isActive ? "text-brand-primary" : ""].join(" ")}>
        {item.icon}
      </span>
      <span>{item.label}</span>
    </Link>
  );
}

export { Sidebar };
export type { SidebarProps, SidebarNavItem };
