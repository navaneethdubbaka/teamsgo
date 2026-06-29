"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

export function CTA() {
  return (
    <section className="relative py-24">
      <div className="mx-auto max-w-7xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl border border-brand-500/20 bg-gradient-to-br from-brand-900/50 to-surface p-12 text-center sm:p-16"
        >
          {/* Background Effects */}
          <div className="absolute top-0 left-1/4 h-64 w-64 rounded-full bg-brand-500/20 blur-[100px]" />
          <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-accent-500/15 blur-[100px]" />

          <div className="relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-brand shadow-xl shadow-brand-500/30"
            >
              <Sparkles className="h-7 w-7 text-white" />
            </motion.div>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
              Ready to Build{" "}
              <span className="text-gradient">Something Amazing</span>?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground">
              Join 50,000+ teams, startups, and professionals already using
              Teams Go to collaborate, hire, and grow.
            </p>

            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="bg-gradient-brand px-8 text-base shadow-lg shadow-brand-500/25 glow-brand hover:opacity-90"
                >
                  Start Building for Free
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/contact">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-brand-500/30 px-8 text-base"
                >
                  Talk to Sales
                </Button>
              </Link>
            </div>

            <p className="mt-4 text-sm text-muted-foreground">
              No credit card required. Free forever plan available.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
