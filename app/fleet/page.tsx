import { ContactSection } from "@/components/contact-section";
import { FleetShowcase } from "@/components/fleet-showcase";
import { PageHero } from "@/components/page-hero";

export const metadata = {
  title: "Fleet Wraps",
};

export default function FleetPage() {
  return (
    <main>
      <PageHero
        eyebrow="Commercial & Fleet"
        title="Wrap fleets with a polished identity customers recognize instantly"
        description="Built for service businesses, contractors, delivery operations, and growing teams that want every vehicle to reinforce the brand."
      />
      <FleetShowcase />
      <ContactSection />
    </main>
  );
}
