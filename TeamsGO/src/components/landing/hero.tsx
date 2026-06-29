"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Users,
  Rocket,
  Briefcase,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  { value: "50K+", label: "Active Teams" },
  { value: "12K+", label: "Startups Launched" },
  { value: "$2.4B", label: "Funding Raised" },
  { value: "180+", label: "Countries" },
];

const quickActions = [
  {
    label: "Join as Individual",
    href: "/signup?type=individual",
    icon: Users,
    color: "from-brand-500 to-brand-600",
  },
  {
    label: "Hire Teams",
    href: "/signup?type=company",
    icon: Briefcase,
    color: "from-accent-500 to-accent-600",
  },
  {
    label: "Build Startup",
    href: "/signup?type=startup",
    icon: Rocket,
    color: "from-purple-500 to-pink-500",
  },
  {
    label: "Find Funding",
    href: "/signup?type=investor",
    icon: TrendingUp,
    color: "from-emerald-500 to-teal-500",
  },
];

export function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-32 pb-20">
      {/* Background Effects */}
      <div className="bg-gradient-mesh absolute inset-0" />
      <div className="bg-grid absolute inset-0" />

      {/* Floating Orbs */}
      <motion.div
        className="absolute top-20 left-[15%] h-72 w-72 rounded-full bg-brand-500/20 blur-[100px]"
        animate={{ y: [-20, 20, -20], scale: [1, 1.1, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute bottom-20 right-[15%] h-96 w-96 rounded-full bg-accent-500/15 blur-[120px]"
        animate={{ y: [20, -20, 20], scale: [1.1, 1, 1.1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mx-auto mb-8 flex w-fit items-center gap-2 rounded-full border border-brand-500/20 bg-brand-500/10 px-4 py-1.5"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
          </span>
          <span className="text-sm font-medium text-brand-300">
            Now in Public Beta — Join 50,000+ teams
          </span>
        </motion.div>

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto max-w-4xl text-center"
        >
          <h1 className="text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
            Where Teams Build,
            <br />
            <span className="text-gradient animate-gradient-shift">
              Startups Launch
            </span>
            , &<br />
            Talent Connects
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground sm:text-xl">
            The all-in-one ecosystem for team hiring, startup building,
            freelancing, and funding. Like LinkedIn meets GitHub meets
            AngelList — but for teams.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <Link href="/signup">
            <Button
              size="lg"
              className="bg-gradient-brand px-8 text-base shadow-lg shadow-brand-500/25 hover:opacity-90 glow-brand"
            >
              Start Building for Free
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
          <Link href="/demo">
            <Button
              size="lg"
              variant="outline"
              className="border-border/50 px-8 text-base"
            >
              Watch Demo
            </Button>
          </Link>
        </motion.div>

        {/* Quick Action Cards */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-16 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {quickActions.map((action, i) => (
            <motion.div
              key={action.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 + i * 0.1 }}
            >
              <Link
                href={action.href}
                className="group glass flex flex-col items-center gap-3 rounded-xl p-5 transition-all hover:border-brand-500/30 hover:shadow-lg hover:shadow-brand-500/10"
              >
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br ${action.color} shadow-lg`}
                >
                  <action.icon className="h-5 w-5 text-white" />
                </div>
                <span className="text-center text-sm font-medium text-foreground/80 group-hover:text-foreground">
                  {action.label}
                </span>
              </Link>
            </motion.div>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mx-auto mt-20 grid max-w-2xl grid-cols-2 gap-8 sm:grid-cols-4"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-gradient sm:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Trusted By */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <p className="text-sm font-medium uppercase tracking-wider text-muted-foreground">
            Trusted by teams at
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-8 opacity-40">
            {["Google", "Meta", "Stripe", "Vercel", "Linear", "Notion"].map(
              (company) => (
                <span
                  key={company}
                  className="text-xl font-bold tracking-tight text-foreground"
                >
                  {company}
                </span>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
