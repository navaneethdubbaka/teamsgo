"use client";

import { motion } from "framer-motion";
import { UserPlus, Users, GitBranch, Rocket } from "lucide-react";

const steps = [
  {
    step: 1,
    title: "Create Your Profile",
    description:
      "Build your professional identity. Add skills, portfolio, experience, and set your goals.",
    icon: UserPlus,
    color: "from-violet-500 to-purple-600",
  },
  {
    step: 2,
    title: "Build or Join a Team",
    description:
      "Find your perfect team or assemble one. Our AI matches you with complementary talent.",
    icon: Users,
    color: "from-blue-500 to-cyan-500",
  },
  {
    step: 3,
    title: "Collaborate & Ship",
    description:
      "Work together with built-in project boards, chat, code sharing, and real-time collaboration.",
    icon: GitBranch,
    color: "from-emerald-500 to-teal-500",
  },
  {
    step: 4,
    title: "Get Hired or Funded",
    description:
      "Showcase your work, attract companies, connect with investors, and grow your career.",
    icon: Rocket,
    color: "from-orange-500 to-rose-500",
  },
];

export function Workflow() {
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
              How It Works
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              From Profile to{" "}
              <span className="text-gradient">Success</span> in 4 Steps
            </h2>
          </motion.div>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-1/2 top-0 bottom-0 hidden w-px -translate-x-1/2 bg-gradient-to-b from-brand-500/50 via-accent-500/50 to-brand-500/50 lg:block" />

          <div className="grid gap-8 lg:gap-12">
            {steps.map((step, i) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`flex flex-col items-center gap-6 lg:flex-row lg:gap-12 ${
                  i % 2 !== 0 ? "lg:flex-row-reverse" : ""
                }`}
              >
                {/* Content */}
                <div
                  className={`flex-1 text-center lg:text-left ${
                    i % 2 !== 0 ? "lg:text-right" : ""
                  }`}
                >
                  <div className="inline-flex items-center gap-2 rounded-full bg-surface-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                    Step {step.step}
                  </div>
                  <h3 className="mt-3 text-2xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-muted-foreground max-w-md mx-auto lg:mx-0">
                    {step.description}
                  </p>
                </div>

                {/* Icon */}
                <div className="relative flex-shrink-0">
                  <div
                    className={`flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} shadow-xl`}
                  >
                    <step.icon className="h-9 w-9 text-white" />
                  </div>
                  <div
                    className={`absolute -inset-1 rounded-2xl bg-gradient-to-br ${step.color} opacity-20 blur-lg`}
                  />
                </div>

                {/* Spacer for layout */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
