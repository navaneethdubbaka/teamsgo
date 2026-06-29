"use client";

import Link from "next/link";
import {
  Globe,
  MessageSquare,
  Mail,
  Heart,
} from "lucide-react";

const footerLinks = {
  Platform: [
    { label: "Team Hiring", href: "/teams" },
    { label: "Startups", href: "/startups" },
    { label: "Freelancing", href: "/freelancing" },
    { label: "Investors", href: "/investors" },
    { label: "AI Matching", href: "/ai-matching" },
  ],
  Resources: [
    { label: "Blog", href: "/blog" },
    { label: "Documentation", href: "/docs" },
    { label: "Community", href: "/community" },
    { label: "Events", href: "/events" },
    { label: "Careers", href: "/careers" },
  ],
  Company: [
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
    { label: "Press", href: "/press" },
    { label: "Partners", href: "/partners" },
  ],
  Legal: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
    { label: "Cookie Policy", href: "/cookies" },
    { label: "Security", href: "/security" },
  ],
};

const socials = [
  { icon: Globe, href: "https://teamsgo.com", label: "Website" },
  { icon: MessageSquare, href: "https://community.teamsgo.com", label: "Community" },
  { icon: Mail, href: "mailto:hello@teamsgo.com", label: "Email" },
];

export function Footer() {
  return (
    <footer className="border-t border-border/50 bg-surface">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 lg:grid-cols-6">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-brand">
                <span className="text-lg font-bold text-white">T</span>
              </div>
              <span className="text-xl font-bold tracking-tight">
                Teams<span className="text-gradient">Go</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              The next-generation collaboration and team hiring ecosystem.
              Build teams, launch startups, find funding.
            </p>

            {/* Socials */}
            <div className="mt-6 flex items-center gap-3">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-9 w-9 items-center justify-center rounded-lg bg-surface-secondary text-muted-foreground transition-colors hover:bg-brand-500/10 hover:text-brand-400"
                  aria-label={social.label}
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-semibold">{category}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border/50 pt-8 sm:flex-row">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Teams Go. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 text-sm text-muted-foreground">
            Made with <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" /> by the Teams Go team
          </p>
        </div>
      </div>
    </footer>
  );
}
