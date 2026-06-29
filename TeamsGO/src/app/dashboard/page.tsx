"use client";

import { motion } from "framer-motion";
import {
  Users,
  Briefcase,
  TrendingUp,
  MessageSquare,
  ArrowUpRight,
  Clock,
  Star,
  Bell,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

const stats = [
  {
    label: "Profile Views",
    value: "1,284",
    change: "+12.5%",
    icon: Users,
    trend: "up",
  },
  {
    label: "Applications",
    value: "23",
    change: "+3",
    icon: Briefcase,
    trend: "up",
  },
  {
    label: "Team Invites",
    value: "7",
    change: "+2",
    icon: Star,
    trend: "up",
  },
  {
    label: "Messages",
    value: "48",
    change: "12 unread",
    icon: MessageSquare,
    trend: "neutral",
  },
];

const recentActivity = [
  {
    id: 1,
    type: "application",
    title: "Applied to Senior Frontend Developer at Synthex AI",
    time: "2 hours ago",
    icon: Briefcase,
  },
  {
    id: 2,
    type: "team",
    title: "You were invited to join Quantum Design",
    time: "5 hours ago",
    icon: Users,
  },
  {
    id: 3,
    type: "message",
    title: "New message from Sarah K. about Project X",
    time: "Yesterday",
    icon: MessageSquare,
  },
  {
    id: 4,
    type: "achievement",
    title: "You earned the 'Top Collaborator' badge",
    time: "2 days ago",
    icon: Star,
  },
  {
    id: 5,
    type: "notification",
    title: "Your startup 'Nebula Labs' got 50 new views",
    time: "3 days ago",
    icon: Bell,
  },
];

const suggestedTeams = [
  {
    name: "CloudNine",
    skills: ["React", "Node.js", "AWS"],
    members: 4,
    rating: 4.8,
  },
  {
    name: "PixelForge",
    skills: ["Figma", "Framer", "CSS"],
    members: 3,
    rating: 4.9,
  },
  {
    name: "DataMinds",
    skills: ["Python", "ML", "TensorFlow"],
    members: 5,
    rating: 4.7,
  },
];

const trendingOpportunities = [
  {
    title: "Full-Stack Developer",
    company: "GreenStack",
    type: "Full-time",
    salary: "$120K-180K",
    posted: "2h ago",
  },
  {
    title: "Design Lead",
    company: "MeshCollab",
    type: "Contract",
    salary: "$90-130/hr",
    posted: "5h ago",
  },
  {
    title: "Co-Founder (CTO)",
    company: "PayFlow",
    type: "Equity",
    salary: "Negotiable",
    posted: "1d ago",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Welcome */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between"
      >
        <div>
          <h2 className="text-2xl font-bold">Welcome back, John!</h2>
          <p className="text-muted-foreground">
            Here&apos;s what&apos;s happening with your profile today.
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          Last active: 2 min ago
        </div>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
          >
            <Card className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                  <p className="mt-1 text-2xl font-bold">{stat.value}</p>
                  <p className="mt-1 flex items-center gap-1 text-xs text-emerald-400">
                    <ArrowUpRight className="h-3 w-3" />
                    {stat.change}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-500/10">
                  <stat.icon className="h-5 w-5 text-brand-400" />
                </div>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Activity Feed */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="lg:col-span-2"
        >
          <Card className="p-6">
            <h3 className="mb-4 font-semibold">Recent Activity</h3>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-4 rounded-lg p-3 transition-colors hover:bg-surface-secondary"
                >
                  <div className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-brand-500/10">
                    <activity.icon className="h-4 w-4 text-brand-400" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm">{activity.title}</p>
                    <p className="mt-1 text-xs text-muted-foreground">
                      {activity.time}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </motion.div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Suggested Teams */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-6">
              <h3 className="mb-4 font-semibold">Suggested Teams</h3>
              <div className="space-y-4">
                {suggestedTeams.map((team) => (
                  <div
                    key={team.name}
                    className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-surface-secondary"
                  >
                    <Avatar className="h-9 w-9">
                      <AvatarFallback className="bg-brand-500/20 text-xs text-brand-400">
                        {team.name[0]}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <p className="text-sm font-medium">{team.name}</p>
                      <div className="flex items-center gap-2">
                        <div className="flex items-center gap-1 text-xs text-amber-400">
                          <Star className="h-3 w-3 fill-amber-400" />
                          {team.rating}
                        </div>
                        <span className="text-xs text-muted-foreground">
                          {team.members} members
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Trending Opportunities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="p-6">
              <h3 className="mb-4 font-semibold">Trending Opportunities</h3>
              <div className="space-y-4">
                {trendingOpportunities.map((opp) => (
                  <div
                    key={opp.title}
                    className="rounded-lg border border-border/50 p-3 transition-colors hover:border-brand-500/20"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm font-medium">{opp.title}</p>
                        <p className="text-xs text-muted-foreground">
                          {opp.company}
                        </p>
                      </div>
                      <Badge variant="secondary" className="text-xs">
                        {opp.type}
                      </Badge>
                    </div>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-xs font-medium text-emerald-400">
                        {opp.salary}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {opp.posted}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
