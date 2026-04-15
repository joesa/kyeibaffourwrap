import { site } from "@/lib/site-data";
import { Mail, MapPin, Phone } from "@/components/icons";
import { QuoteForm } from "@/components/quote-form";
import { SectionHeading } from "@/components/section-heading";

export function ContactSection() {
  return (
    <section className="bg-[#0E1014] py-20 lg:py-28">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr]">
          <div>
            <SectionHeading
              eyebrow="Contact & Quote"
              title="Ready to transform the vehicle or wrap the whole fleet?"
              description="This final section is designed to convert. It pairs a premium form with business info, trust cues, and clear next actions."
            />
            <div className="mt-8 grid gap-4">
              <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3 text-white">
                  <Phone className="h-5 w-5 text-brand-lime" />
                  <span className="font-semibold">{site.phoneDisplay}</span>
                </div>
                <p className="mt-2 text-sm text-zinc-400">
                  Call for rush availability, scheduling, and fleet consultations.
                </p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3 text-white">
                  <MapPin className="h-5 w-5 text-brand-lime" />
                  <span className="font-semibold">{site.address}</span>
                </div>
                <p className="mt-2 text-sm text-zinc-400">
                  Easy access, secure indoor workspace, and customer pickup area.
                </p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                <div className="flex items-center gap-3 text-white">
                  <Mail className="h-5 w-5 text-brand-lime" />
                  <span className="font-semibold">{site.email}</span>
                </div>
                <p className="mt-2 text-sm text-zinc-400">
                  Send photos and references for quicker quoting.
                </p>
              </div>
            </div>
          </div>

          <QuoteForm />
        </div>
      </div>
    </section>
  );
}
