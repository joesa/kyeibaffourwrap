import { PageHero } from "@/components/page-hero";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { ContactSection } from "@/components/contact-section";

export const metadata = {
  title: "Portfolio",
};

export default function PortfolioPage() {
  return (
    <main>
      <PageHero
        eyebrow="Portfolio"
        title="Gallery-first project showcase"
        description="Filter by finish and project type to see how the studio handles daily drivers, performance cars, SUVs, and commercial vehicles."
      />
      <section className="shell section-space">
        <PortfolioGrid />
      </section>
      <ContactSection />
    </main>
  );
}
