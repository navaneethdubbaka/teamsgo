"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Zap } from "lucide-react";

const features = [
  {
    title: "Build Dream Teams",
    description: "Find the perfect team or assemble your own with AI-powered matching.",
  },
  {
    title: "Launch Startups",
    description: "From idea to funded — get the tools and connections you need.",
  },
  {
    title: "Get Hired",
    description: "Companies actively hiring complete teams and talented individuals.",
  },
];

export function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      {/* Left Panel - Decorative */}
      <div className="relative hidden overflow-hidden bg-gradient-to-br from-brand-900 to-background lg:flex lg:flex-col lg:justify-between lg:p-12">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-gradient-mesh opacity-50" />
        <div className="absolute top-20 left-20 h-64 w-64 rounded-full bg-brand-500/20 blur-[100px]" />
        <div className="absolute bottom-20 right-20 h-64 w-64 rounded-full bg-accent-500/15 blur-[100px]" />

        <div className="relative">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-brand">
              <span className="text-xl font-bold text-white">T</span>
            </div>
            <span className="text-2xl font-bold tracking-tight">
              Teams<span className="text-gradient">Go</span>
            </span>
          </Link>
        </div>

        <div className="relative space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="text-4xl font-bold leading-tight">
              Where Teams Build,
              <br />
              <span className="text-gradient">Startups Launch</span>
            </h1>
            <p className="mt-4 max-w-md text-lg text-muted-foreground">
              Join 50,000+ teams, startups, and professionals in the future of
              collaboration.
            </p>
          </motion.div>

          <div className="space-y-4">
            {features.map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 + i * 0.1 }}
                className="flex items-start gap-4"
              >
                <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-500/10">
                  <Zap className="h-5 w-5 text-brand-400" />
                </div>
                <div>
                  <h3 className="font-semibold">{feature.title}</h3>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        <p className="relative text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Teams Go. All rights reserved.
        </p>
      </div>

      {/* Right Panel - Form */}
      <div className="flex flex-col items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  );
}
