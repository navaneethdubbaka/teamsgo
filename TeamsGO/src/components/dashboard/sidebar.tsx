"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  Compass,
  Users,
  FolderKanban,
  Rocket,
  TrendingUp,
  MessageSquare,
  Bell,
  Calendar,
  GraduationCap,
  BarChart3,
  Settings,
  Sparkles,
  Search,
} from "lucide-react";

const mainNav = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Explore", href: "/dashboard/explore", icon: Compass },
  { label: "Teams", href: "/dashboard/teams", icon: Users },
  { label: "Projects", href: "/dashboard/projects", icon: FolderKanban },
  { label: "Startups", href: "/dashboard/startups", icon: Rocket },
  { label: "Funding", href: "/dashboard/funding", icon: TrendingUp },
];

const communicationNav = [
  { label: "Messages", href: "/dashboard/messages", icon: MessageSquare, badge: 3 },
  { label: "Notifications", href: "/dashboard/notifications", icon: Bell, badge: 12 },
  { label: "Events", href: "/dashboard/events", icon: Calendar },
];

const growthNav = [
  { label: "Learning", href: "/dashboard/learning", icon: GraduationCap },
  { label: "Analytics", href: "/dashboard/analytics", icon: BarChart3 },
  { label: "AI Assistant", href: "/dashboard/ai", icon: Sparkles },
];

const bottomNav = [
  { label: "Settings", href: "/dashboard/settings", icon: Settings },
];

interface SidebarProps {
  className?: string;
}

export function Sidebar({ className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "flex h-screen w-64 flex-col border-r border-border/50 bg-surface",
        className
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center gap-2.5 border-b border-border/50 px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-brand">
            <span className="text-sm font-bold text-white">T</span>
          </div>
          <span className="text-lg font-bold tracking-tight">
            Teams<span className="text-gradient">Go</span>
          </span>
        </Link>
      </div>

      {/* Search */}
      <div className="px-4 py-3">
        <div className="flex items-center gap-2 rounded-lg bg-surface-secondary px-3 py-2 text-sm text-muted-foreground">
          <Search className="h-4 w-4" />
          <span>Search...</span>
          <kbd className="ml-auto rounded border border-border bg-surface px-1.5 py-0.5 text-[10px] font-medium">
            /
          </kbd>
        </div>
      </div>

      {/* Main Nav */}
      <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-2">
        <div className="space-y-0.5">
          {mainNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                pathname === item.href
                  ? "bg-brand-500/10 text-brand-400"
                  : "text-muted-foreground hover:bg-surface-secondary hover:text-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </div>

        <div className="pt-4">
          <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Communication
          </p>
          <div className="space-y-0.5">
            {communicationNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-brand-500/10 text-brand-400"
                    : "text-muted-foreground hover:bg-surface-secondary hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
                {item.badge && (
                  <span className="ml-auto rounded-full bg-brand-500/20 px-2 py-0.5 text-xs font-medium text-brand-400">
                    {item.badge}
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>

        <div className="pt-4">
          <p className="mb-1 px-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Growth
          </p>
          <div className="space-y-0.5">
            {growthNav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "bg-brand-500/10 text-brand-400"
                    : "text-muted-foreground hover:bg-surface-secondary hover:text-foreground"
                )}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </nav>

      {/* Bottom Nav */}
      <div className="border-t border-border/50 px-3 py-3">
        {bottomNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              "flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
              pathname === item.href
                ? "bg-brand-500/10 text-brand-400"
                : "text-muted-foreground hover:bg-surface-secondary hover:text-foreground"
            )}
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}
