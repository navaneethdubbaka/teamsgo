"use client";

import { motion } from "framer-motion";
import { TrendingUp, Users, ExternalLink, ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const startups = [
  {
    name: "Synthex AI",
    tagline: "AI-powered code review and generation platform",
    category: "AI / Developer Tools",
    stage: "Series A",
    traction: "$1.2M ARR",
    growth: "+340%",
    teamSize: 12,
    raised: "$8.5M",
    founders: [
      { name: "Rohan M." },
      { name: "Priya S." },
    ],
  },
  {
    name: "GreenStack",
    tagline: "Carbon tracking for software infrastructure",
    category: "Climate Tech",
    stage: "Seed",
    traction: "450 Customers",
    growth: "+180%",
    teamSize: 8,
    raised: "$2.1M",
    founders: [
      { name: "Emma L." },
      { name: "Carlos R." },
    ],
  },
  {
    name: "PayFlow",
    tagline: "Instant cross-border payments for freelancers",
    category: "Fintech",
    stage: "Pre-Seed",
    traction: "12K Users",
    growth: "+520%",
    teamSize: 5,
    raised: "$500K",
    founders: [
      { name: "Aisha K." },
    ],
  },
  {
    name: "MeshCollab",
    tagline: "Real-time design collaboration for remote teams",
    category: "SaaS / Design",
    stage: "Series B",
    traction: "$4.8M ARR",
    growth: "+95%",
    teamSize: 28,
    raised: "$22M",
    founders: [
      { name: "James W." },
      { name: "Sophie C." },
      { name: "Dev P." },
    ],
  },
];

const stageColors: Record<string, string> = {
  "Pre-Seed": "bg-amber-500/10 text-amber-400",
  Seed: "bg-emerald-500/10 text-emerald-400",
  "Series A": "bg-blue-500/10 text-blue-400",
  "Series B": "bg-purple-500/10 text-purple-400",
};

export function FeaturedStartups() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-12 flex items-end justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
              Rising Stars
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Startups
            </h2>
            <p className="mt-2 text-muted-foreground">
              Discover the next generation of companies building on Teams Go.
            </p>
          </motion.div>
          <motion.a
            href="/startups"
            className="hidden items-center gap-1 text-sm font-medium text-brand-400 hover:text-brand-300 sm:flex"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Explore startups
            <ExternalLink className="h-3.5 w-3.5" />
          </motion.a>
        </div>

        {/* Startup Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {startups.map((startup, i) => (
            <motion.div
              key={startup.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <a
                href={`/startups/${startup.name.toLowerCase().replace(/\s/g, "-")}`}
                className="group block rounded-2xl border border-border/50 bg-surface p-5 transition-all hover:border-brand-500/20 hover:shadow-lg hover:shadow-brand-500/5"
              >
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-rose-500 text-sm font-bold text-white">
                    {startup.name[0]}
                  </div>
                  <Badge
                    variant="secondary"
                    className={`text-xs ${stageColors[startup.stage] || ""}`}
                  >
                    {startup.stage}
                  </Badge>
                </div>

                <h3 className="mt-3 font-semibold group-hover:text-brand-400 transition-colors">
                  {startup.name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                  {startup.tagline}
                </p>

                {/* Metrics */}
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <div className="rounded-lg bg-surface-secondary p-2.5">
                    <div className="text-xs text-muted-foreground">Traction</div>
                    <div className="mt-0.5 text-sm font-semibold">
                      {startup.traction}
                    </div>
                  </div>
                  <div className="rounded-lg bg-surface-secondary p-2.5">
                    <div className="text-xs text-muted-foreground">Growth</div>
                    <div className="mt-0.5 flex items-center gap-1 text-sm font-semibold text-emerald-400">
                      <TrendingUp className="h-3 w-3" />
                      {startup.growth}
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-4">
                  <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                    <Users className="h-3.5 w-3.5" />
                    {startup.teamSize} members
                  </div>
                  <div className="flex items-center gap-1 text-xs font-medium text-brand-400">
                    Raised {startup.raised}
                    <ArrowUpRight className="h-3 w-3" />
                  </div>
                </div>
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
