import { PageHero } from "@/components/page-hero";
import { ServicesGrid } from "@/components/services-grid";
import { FaqSection } from "@/components/faq-list";
import { ContactSection } from "@/components/contact-section";

export const metadata = {
  title: "Services",
};

export default function ServicesPage() {
  return (
    <main>
      <PageHero
        eyebrow="Services"
        title="Premium wrap services for personal vehicles and business fleets"
        description="Explore full color changes, accents, dechrome packages, commercial wraps, and protective upgrades designed to improve appearance, visibility, and finish quality."
      />
      <ServicesGrid />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
