"use client";

import { Navbar } from "../ui/Navbar";
import { Sidebar } from "../ui/Sidebar";
import { BottomNav } from "./BottomNav";
import { HomeIcon, TrophyIcon, ChatIcon, SocialIcon, SignOutIcon } from "../icons";

const sidebarTopItems = [
  { label: "Home", href: "/", icon: <HomeIcon size="md" /> },
  { label: "My Tournament", href: "/tournaments", icon: <TrophyIcon size="md" /> },
  { label: "Social", href: "/social", icon: <SocialIcon size="md" /> },
  { label: "Chat", href: "/chat", icon: <ChatIcon size="md" /> },
];

const sidebarBottomItems = [
  { label: "Logout", href: "/logout", icon: <SignOutIcon size="md" />, danger: true },
];

interface AppShellProps {
  children: React.ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-bg-base">
      {/* Sidebar — desktop only, full height, above header */}
      <div className="hidden lg:block">
        <Sidebar topItems={sidebarTopItems} bottomItems={sidebarBottomItems} />
      </div>

      {/* Header — desktop: starts after sidebar; mobile: full width */}
      <Navbar userName="Sanju Rani" tickets={341} coins="3.4k" />

      {/* Main content */}
      <main className="pt-(--navbar-height) lg:pl-(--sidebar-width) pb-16 lg:pb-0">
        {children}
      </main>

      {/* Bottom nav — mobile only */}
      <BottomNav />
    </div>
  );
}
