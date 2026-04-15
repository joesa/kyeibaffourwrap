import { ContactSection } from "@/components/contact-section";
import { PageHero } from "@/components/page-hero";

export const metadata = {
  title: "Contact",
};

export default function ContactPage() {
  return (
    <main>
      <PageHero
        eyebrow="Contact"
        title="Request a quote, book a consultation, or ask about fleet pricing"
        description="This page is ready for local business contact details and is already wired to a working Next.js API endpoint for quote submission."
      />
      <ContactSection />
    </main>
  );
}
