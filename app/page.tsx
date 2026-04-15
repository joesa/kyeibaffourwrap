import { BeforeAfterShowcase } from "@/components/before-after-showcase";
import { ContactSection } from "@/components/contact-section";
import { FaqSection } from "@/components/faq-list";
import { FinishSelectorSection } from "@/components/finish-selector";
import { FleetShowcase } from "@/components/fleet-showcase";
import { Hero } from "@/components/hero";
import { PortfolioGrid } from "@/components/portfolio-grid";
import { ProcessGridSection } from "@/components/process-grid";
import { SectionHeading } from "@/components/section-heading";
import { ServicesGrid } from "@/components/services-grid";
import { TestimonialsSection } from "@/components/testimonials-grid";
import { TrustStrip } from "@/components/trust-strip";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <TrustStrip />
      <ServicesGrid />
      <BeforeAfterShowcase />
      <section className="bg-[#0E1014] py-20 lg:py-28">
        <div className="shell">
          <SectionHeading
            eyebrow="Portfolio"
            title="Recent wrap projects built to be seen up close"
            description="A gallery-first section that shows the range of finishes, vehicle types, and commercial branding work your shop can handle."
          />
          <PortfolioGrid preview />
        </div>
      </section>
      <FinishSelectorSection />
      <ProcessGridSection />
      <FleetShowcase />
      <TestimonialsSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}
