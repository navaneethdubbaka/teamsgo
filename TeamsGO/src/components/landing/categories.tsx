"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Users,
  Briefcase,
  Rocket,
  TrendingUp,
  GitBranch,
  Zap,
  ArrowRight,
} from "lucide-react";

const categories = [
  {
    title: "Team Hiring",
    description:
      "Hire complete, vetted teams for your projects. Browse skill stacks, portfolios, and ratings.",
    icon: Users,
    href: "/teams",
    gradient: "from-violet-500 to-purple-600",
    glow: "group-hover:shadow-violet-500/20",
  },
  {
    title: "Freelancing",
    description:
      "Find top freelancers or collaborate in groups. Build your reputation and portfolio.",
    icon: Briefcase,
    href: "/freelancing",
    gradient: "from-blue-500 to-cyan-500",
    glow: "group-hover:shadow-blue-500/20",
  },
  {
    title: "Startup Building",
    description:
      "Launch and grow your startup. Find co-founders, build your team, and track progress.",
    icon: Rocket,
    href: "/startups",
    gradient: "from-orange-500 to-rose-500",
    glow: "group-hover:shadow-orange-500/20",
  },
  {
    title: "Investor Network",
    description:
      "Connect with investors, pitch your startup, and secure funding for your next big idea.",
    icon: TrendingUp,
    href: "/investors",
    gradient: "from-emerald-500 to-teal-500",
    glow: "group-hover:shadow-emerald-500/20",
  },
  {
    title: "Collaboration",
    description:
      "Work together seamlessly with project boards, real-time chat, and integrated tools.",
    icon: GitBranch,
    href: "/projects",
    gradient: "from-pink-500 to-rose-500",
    glow: "group-hover:shadow-pink-500/20",
  },
  {
    title: "AI Matching",
    description:
      "Let AI find your perfect team, co-founder, investor, or job match. Smart recommendations.",
    icon: Zap,
    href: "/ai-matching",
    gradient: "from-amber-500 to-yellow-500",
    glow: "group-hover:shadow-amber-500/20",
  },
];

export function Categories() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Section Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
              Everything You Need
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              One Platform,{" "}
              <span className="text-gradient">Infinite Possibilities</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Whether you're building a team, launching a startup, or seeking
              funding — we've got you covered.
            </p>
          </motion.div>
        </div>

        {/* Category Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                href={category.href}
                className={`group relative block overflow-hidden rounded-2xl border border-border/50 bg-surface p-6 transition-all duration-300 hover:border-transparent hover:shadow-xl ${category.glow}`}
              >
                {/* Hover Gradient Border */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative">
                  <div
                    className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${category.gradient} shadow-lg`}
                  >
                    <category.icon className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="mt-4 text-xl font-semibold">{category.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {category.description}
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-sm font-medium text-brand-400 opacity-0 transition-opacity group-hover:opacity-100">
                    Explore
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
