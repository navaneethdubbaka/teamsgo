"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Check, Zap, Crown, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const plans = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for getting started",
    icon: Zap,
    features: [
      "Create your profile",
      "Join up to 3 teams",
      "Basic messaging",
      "Public projects",
      "Community access",
      "Limited AI matching",
    ],
    cta: "Get Started",
    href: "/signup",
    popular: false,
  },
  {
    name: "Pro",
    price: "$19",
    period: "/month",
    description: "For serious professionals",
    icon: Crown,
    features: [
      "Everything in Free",
      "Unlimited teams",
      "Priority messaging",
      "Advanced analytics",
      "Full AI matching",
      "Portfolio showcase",
      "Verified badge",
      "Priority support",
    ],
    cta: "Start Pro Trial",
    href: "/signup?plan=pro",
    popular: true,
  },
  {
    name: "Startup",
    price: "$49",
    period: "/month",
    description: "For growing startups",
    icon: Building2,
    features: [
      "Everything in Pro",
      "Startup profile page",
      "Investor matching",
      "Funding tools",
      "Team hiring dashboard",
      "Custom branding",
      "API access",
      "Dedicated support",
    ],
    cta: "Start Startup Plan",
    href: "/signup?plan=startup",
    popular: false,
  },
];

export function Pricing() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto mb-16 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-sm font-semibold uppercase tracking-wider text-brand-400">
              Simple Pricing
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Plans for Every{" "}
              <span className="text-gradient">Stage</span>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Start free, scale as you grow. No hidden fees, cancel anytime.
            </p>
          </motion.div>
        </div>

        {/* Pricing Cards */}
        <div className="mx-auto grid max-w-5xl gap-6 lg:grid-cols-3">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`relative rounded-2xl border p-6 ${
                plan.popular
                  ? "border-brand-500/50 bg-surface shadow-xl shadow-brand-500/10"
                  : "border-border/50 bg-surface"
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-gradient-brand">
                  Most Popular
                </Badge>
              )}

              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                    plan.popular
                      ? "bg-gradient-to-br from-brand-500 to-accent-500"
                      : "bg-surface-secondary"
                  }`}
                >
                  <plan.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold">{plan.name}</h3>
                  <p className="text-xs text-muted-foreground">
                    {plan.description}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <span className="text-4xl font-bold">{plan.price}</span>
                <span className="text-muted-foreground">{plan.period}</span>
              </div>

              <ul className="mt-6 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 h-4 w-4 flex-shrink-0 text-brand-400" />
                    {feature}
                  </li>
                ))}
              </ul>

              <Link href={plan.href} className="mt-6 block">
                <Button
                  className={`w-full ${
                    plan.popular
                      ? "bg-gradient-brand glow-brand hover:opacity-90"
                      : ""
                  }`}
                  variant={plan.popular ? "default" : "outline"}
                >
                  {plan.cta}
                </Button>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
