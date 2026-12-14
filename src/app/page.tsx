import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { PortfolioShell } from "@/components/layout/PortfolioShell";

export default function HomePage() {
  return (
    <PortfolioShell>
      <Hero />
      <Projects />
      <Experience />
    </PortfolioShell>
  );
}
