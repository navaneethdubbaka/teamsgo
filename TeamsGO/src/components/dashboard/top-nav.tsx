"use client";

import Link from "next/link";
import {
  Bell,
  Plus,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function TopNav() {
  return (
    <header className="flex h-16 items-center justify-between border-b border-border/50 bg-surface px-6">
      <div>
        <h1 className="text-lg font-semibold">Dashboard</h1>
      </div>

      <div className="flex items-center gap-3">
        <Button variant="ghost" size="icon" className="relative">
          <Sparkles className="h-4 w-4 text-brand-400" />
        </Button>

        <Button variant="ghost" size="icon" className="relative">
          <Bell className="h-4 w-4" />
          <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-brand-500 text-[10px] font-bold text-white">
            5
          </span>
        </Button>

        <Button size="sm" className="bg-gradient-brand hover:opacity-90">
          <Plus className="mr-1 h-3.5 w-3.5" />
          Create
        </Button>

        <Link href="/dashboard/profile">
          <Avatar className="h-8 w-8 cursor-pointer">
            <AvatarFallback className="bg-brand-500/20 text-sm text-brand-400">
              JD
            </AvatarFallback>
          </Avatar>
        </Link>
      </div>
    </header>
  );
}
