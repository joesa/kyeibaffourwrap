import Image from "next/image";
import { PageHero } from "@/components/page-hero";
import { SectionHeading } from "@/components/section-heading";
import { ContactSection } from "@/components/contact-section";

export const metadata = {
  title: "About",
};

export default function AboutPage() {
  return (
    <main>
      <PageHero
        eyebrow="About the Studio"
        title="A luxury-first wrap shop built around precision, process, and finish quality"
        description="Use this page to tell your story, show the workspace, highlight your standards, and introduce what makes your install quality stand out in your market."
      />
      <section className="shell section-space">
        <div className="grid gap-8 lg:grid-cols-[1.02fr_0.98fr]">
          <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5">
            <div className="relative h-[360px]">
              <Image src="/shop-interior.svg" alt="Wrap studio interior" fill className="object-cover" />
            </div>
          </div>
          <div className="rounded-[32px] border border-white/10 bg-[#121316] p-8 sm:p-10">
            <SectionHeading
              eyebrow="Studio Standards"
              title="Craftsmanship that holds up under close inspection"
              description="This layout is designed for your real team story, certifications, and material partners. It gives you a premium section to explain quality control, prep standards, and aftercare."
            />
            <div className="mt-8 grid gap-4">
              {[
                "Climate-controlled indoor install space",
                "Paint-safe prep and wrap removal standards",
                "Premium films curated by finish and durability",
                "Detailed final walkthrough and aftercare guidance",
              ].map((item) => (
                <div key={item} className="rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-zinc-300">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <ContactSection />
    </main>
  );
}
