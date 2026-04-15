import { services } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";
import { ServiceCard } from "@/components/service-card";

export function ServicesGrid() {
  return (
    <section className="shell section-space">
      <SectionHeading
        eyebrow="Services"
        title="From stealth color changes to branded fleet builds"
        description="A premium service mix designed for enthusiasts, daily drivers, and businesses that want a cleaner, bolder, more professional presence on the road."
      />
      <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
        {services.map((item) => (
          <ServiceCard key={item.title} item={item} />
        ))}
      </div>
    </section>
  );
}
