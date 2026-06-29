"use client";

import { motion } from "framer-motion";
import {
  Calendar,
  Trophy,
  Users,
  MessageSquare,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const stats = [
  {
    icon: Users,
    value: "50K+",
    label: "Community Members",
    color: "from-violet-500 to-purple-600",
  },
  {
    icon: Calendar,
    value: "200+",
    label: "Monthly Events",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Trophy,
    value: "150+",
    label: "Hackathons Hosted",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: MessageSquare,
    value: "1M+",
    label: "Messages Daily",
    color: "from-emerald-500 to-teal-500",
  },
];

const events = [
  {
    title: "Global Hackathon 2026",
    date: "June 15-17, 2026",
    type: "Hackathon",
    participants: "2,500+ registered",
  },
  {
    title: "Startup Pitch Night",
    date: "May 28, 2026",
    type: "Networking",
    participants: "800+ attendees",
  },
  {
    title: "AI in Teams Workshop",
    date: "May 22, 2026",
    type: "Workshop",
    participants: "1,200+ spots",
  },
];

export function Community() {
  return (
    <section className="relative py-24">
      <div className="absolute inset-0 bg-surface-secondary/50" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
              Community
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Join a Thriving{" "}
              <span className="text-gradient">Ecosystem</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Connect, learn, and grow with builders worldwide.
            </p>
          </motion.div>
        </div>

        {/* Stats Grid */}
        <div className="mb-12 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-2xl border border-border/50 bg-surface p-5 text-center"
            >
              <div
                className={`mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${stat.color}`}
              >
                <stat.icon className="h-5 w-5 text-white" />
              </div>
              <div className="mt-3 text-2xl font-bold text-gradient">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Upcoming Events */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-2xl border border-border/50 bg-surface p-6"
        >
          <div className="mb-6 flex items-center justify-between">
            <h3 className="text-lg font-semibold">Upcoming Events</h3>
            <Button variant="ghost" size="sm" className="text-brand-400">
              View all
              <ArrowRight className="ml-1 h-3.5 w-3.5" />
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {events.map((event) => (
              <div
                key={event.title}
                className="rounded-xl border border-border/50 bg-surface-secondary p-4 transition-colors hover:border-brand-500/20"
              >
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-brand-400" />
                  <span className="text-xs text-muted-foreground">
                    {event.date}
                  </span>
                </div>
                <h4 className="mt-2 font-medium">{event.title}</h4>
                <div className="mt-2 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {event.participants}
                  </span>
                  <span className="rounded-full bg-brand-500/10 px-2 py-0.5 text-xs text-brand-400">
                    {event.type}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
