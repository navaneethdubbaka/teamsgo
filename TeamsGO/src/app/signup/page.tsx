"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  User,
  Users,
  Rocket,
  TrendingUp,
  Building2,
  Check,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AuthLayout } from "@/components/auth/auth-layout";

const userTypes = [
  {
    id: "individual",
    label: "Individual",
    description: "Freelancer or professional",
    icon: User,
  },
  {
    id: "team",
    label: "Team",
    description: "A group of collaborators",
    icon: Users,
  },
  {
    id: "startup",
    label: "Startup",
    description: "Building a company",
    icon: Rocket,
  },
  {
    id: "investor",
    label: "Investor",
    description: "Looking to invest",
    icon: TrendingUp,
  },
  {
    id: "company",
    label: "Company",
    description: "Hiring talent",
    icon: Building2,
  },
];

export default function SignupPage() {
  const [selectedType, setSelectedType] = useState("individual");
  const [step, setStep] = useState(1);

  return (
    <AuthLayout>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-8">
          <h2 className="text-2xl font-bold">Create your account</h2>
          <p className="mt-2 text-muted-foreground">
            Join the future of collaboration
          </p>
        </div>

        {step === 1 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Label className="mb-3 block text-sm font-medium">
              I am a...
            </Label>
            <div className="grid grid-cols-2 gap-3">
              {userTypes.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`relative flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-all ${
                    selectedType === type.id
                      ? "border-brand-500 bg-brand-500/10"
                      : "border-border/50 hover:border-border"
                  }`}
                >
                  {selectedType === type.id && (
                    <div className="absolute right-2 top-2">
                      <Check className="h-4 w-4 text-brand-400" />
                    </div>
                  )}
                  <type.icon
                    className={`h-5 w-5 ${
                      selectedType === type.id
                        ? "text-brand-400"
                        : "text-muted-foreground"
                    }`}
                  />
                  <div>
                    <div className="font-medium">{type.label}</div>
                    <div className="text-xs text-muted-foreground">
                      {type.description}
                    </div>
                  </div>
                </button>
              ))}
            </div>
            <Button
              className="mt-6 w-full bg-gradient-brand hover:opacity-90"
              onClick={() => setStep(2)}
            >
              Continue
            </Button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <form className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First name</Label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last name</Label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Create a strong password"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input id="username" placeholder="johndoe" />
              </div>

              <Button
                type="button"
                className="w-full bg-gradient-brand hover:opacity-90"
                onClick={() => setStep(3)}
              >
                Create Account
              </Button>

              <Button
                type="button"
                variant="ghost"
                className="w-full"
                onClick={() => setStep(1)}
              >
                Back
              </Button>
            </form>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="text-center"
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/10">
              <Check className="h-8 w-8 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold">Account Created!</h3>
            <p className="mt-2 text-muted-foreground">
              Welcome to Teams Go. Let&apos;s set up your profile.
            </p>
            <Link href="/onboarding">
              <Button className="mt-6 w-full bg-gradient-brand hover:opacity-90">
                Complete Your Profile
              </Button>
            </Link>
          </motion.div>
        )}

        {step < 3 && (
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-brand-400 hover:text-brand-300"
            >
              Sign in
            </Link>
          </p>
        )}
      </motion.div>
    </AuthLayout>
  );
}
