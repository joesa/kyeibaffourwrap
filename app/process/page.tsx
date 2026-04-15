import { ContactSection } from "@/components/contact-section";
import { PageHero } from "@/components/page-hero";
import { ProcessGridSection } from "@/components/process-grid";

export const metadata = {
  title: "Process",
};

export default function ProcessPage() {
  return (
    <main>
      <PageHero
        eyebrow="Process"
        title="A clean, transparent workflow from quote to pickup"
        description="Customers trust the shop faster when they understand how the vehicle is inspected, wrapped, detailed, and handed back."
      />
      <ProcessGridSection />
      <ContactSection />
    </main>
  );
}
