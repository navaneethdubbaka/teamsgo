import { Navbar } from "@/components/landing/navbar";
import { Hero } from "@/components/landing/hero";
import { Categories } from "@/components/landing/categories";
import { FeaturedTeams } from "@/components/landing/featured-teams";
import { FeaturedStartups } from "@/components/landing/featured-startups";
import { Workflow } from "@/components/landing/workflow";
import { Community } from "@/components/landing/community";
import { Pricing } from "@/components/landing/pricing";
import { CTA } from "@/components/landing/cta";
import { Footer } from "@/components/landing/footer";

export default function HomePage() {
  return (
    <main className="relative">
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedTeams />
      <FeaturedStartups />
      <Workflow />
      <Community />
      <Pricing />
      <CTA />
      <Footer />
    </main>
  );
}
