import { testimonials } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";
import { Star } from "@/components/icons";

export function TestimonialsSection() {
  return (
    <section className="bg-[#0E1014] py-20 lg:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Reviews"
          title="Proof that the shop experience feels as polished as the final finish"
          description="Testimonials help balance the luxury look with trust, reliability, and real delivery on quality."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {testimonials.map((item) => (
            <div key={item.name} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <div className="flex items-center gap-1 text-brand-lime">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-5 text-base leading-7 text-zinc-300">“{item.quote}”</p>
              <div className="mt-6 border-t border-white/10 pt-4">
                <div className="font-semibold text-white">{item.name}</div>
                <div className="text-sm text-zinc-400">{item.vehicle}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
