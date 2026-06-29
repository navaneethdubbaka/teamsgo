"use client";

import { motion } from "framer-motion";
import { Star, MapPin, ExternalLink } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const teams = [
  {
    name: "Nebula Labs",
    tagline: "Full-stack product team specializing in SaaS",
    rating: 4.9,
    reviews: 127,
    location: "San Francisco, CA",
    skills: ["React", "Node.js", "AWS", "TypeScript"],
    members: [
      { name: "Sarah K.", avatar: "" },
      { name: "Mike R.", avatar: "" },
      { name: "Lisa C.", avatar: "" },
      { name: "James W.", avatar: "" },
    ],
    projects: 34,
    available: true,
  },
  {
    name: "Quantum Design",
    tagline: "UI/UX and brand design collective",
    rating: 4.8,
    reviews: 89,
    location: "London, UK",
    skills: ["Figma", "Framer", "Webflow", "Illustration"],
    members: [
      { name: "Emma T.", avatar: "" },
      { name: "David L.", avatar: "" },
      { name: "Anna S.", avatar: "" },
    ],
    projects: 56,
    available: true,
  },
  {
    name: "DataForge",
    tagline: "ML & data engineering powerhouse",
    rating: 4.9,
    reviews: 64,
    location: "Berlin, Germany",
    skills: ["Python", "TensorFlow", "Spark", "Kubernetes"],
    members: [
      { name: "Alex M.", avatar: "" },
      { name: "Priya P.", avatar: "" },
      { name: "Tom H.", avatar: "" },
      { name: "Yuki N.", avatar: "" },
      { name: "Raj K.", avatar: "" },
    ],
    projects: 28,
    available: false,
  },
  {
    name: "MobileFirst",
    tagline: "Cross-platform mobile development team",
    rating: 4.7,
    reviews: 103,
    location: "Toronto, Canada",
    skills: ["React Native", "Flutter", "Swift", "Kotlin"],
    members: [
      { name: "Chris B.", avatar: "" },
      { name: "Fatima A.", avatar: "" },
      { name: "Leo Z.", avatar: "" },
    ],
    projects: 41,
    available: true,
  },
];

export function FeaturedTeams() {
  return (
    <section className="relative py-24">
      {/* Subtle bg */}
      <div className="absolute inset-0 bg-surface-secondary/50" />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mb-12 flex items-end justify-between">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
              Top Rated
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
              Featured Teams
            </h2>
            <p className="mt-2 text-muted-foreground">
              Discover pre-vetted teams ready to bring your vision to life.
            </p>
          </motion.div>
          <motion.a
            href="/teams"
            className="hidden items-center gap-1 text-sm font-medium text-brand-400 hover:text-brand-300 sm:flex"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            View all teams
            <ExternalLink className="h-3.5 w-3.5" />
          </motion.a>
        </div>

        {/* Team Cards */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {teams.map((team, i) => (
            <motion.div
              key={team.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <a
                href={`/teams/${team.name.toLowerCase().replace(/\s/g, "-")}`}
                className="group block rounded-2xl border border-border/50 bg-surface p-5 transition-all hover:border-brand-500/20 hover:shadow-lg hover:shadow-brand-500/5"
              >
                {/* Team Header */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-sm font-bold text-white">
                      {team.name[0]}
                    </div>
                    <div>
                      <h3 className="font-semibold group-hover:text-brand-400 transition-colors">
                        {team.name}
                      </h3>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3" />
                        {team.location}
                      </div>
                    </div>
                  </div>
                  {team.available ? (
                    <Badge
                      variant="secondary"
                      className="bg-emerald-500/10 text-emerald-400 text-xs"
                    >
                      Available
                    </Badge>
                  ) : (
                    <Badge variant="secondary" className="text-xs">
                      Busy
                    </Badge>
                  )}
                </div>

                <p className="mt-3 text-sm text-muted-foreground line-clamp-2">
                  {team.tagline}
                </p>

                {/* Skills */}
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {team.skills.slice(0, 3).map((skill) => (
                    <Badge
                      key={skill}
                      variant="outline"
                      className="text-xs font-normal"
                    >
                      {skill}
                    </Badge>
                  ))}
                  {team.skills.length > 3 && (
                    <Badge variant="outline" className="text-xs font-normal">
                      +{team.skills.length - 3}
                    </Badge>
                  )}
                </div>

                {/* Footer */}
                <div className="mt-4 flex items-center justify-between border-t border-border/50 pt-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
                    <span className="text-sm font-medium">{team.rating}</span>
                    <span className="text-xs text-muted-foreground">
                      ({team.reviews})
                    </span>
                  </div>
                  <div className="flex -space-x-2">
                    {team.members.slice(0, 3).map((member) => (
                      <Avatar
                        key={member.name}
                        className="h-6 w-6 border-2 border-surface"
                      >
                        <AvatarFallback className="text-[10px]">
                          {member.name[0]}
                        </AvatarFallback>
                      </Avatar>
                    ))}
                    {team.members.length > 3 && (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-surface bg-surface-secondary text-[10px] font-medium">
                        +{team.members.length - 3}
                      </div>
                    )}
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
