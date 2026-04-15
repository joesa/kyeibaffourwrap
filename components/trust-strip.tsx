import { Clock, Dollar, ShieldCheck, Star } from "@/components/icons";

export function TrustStrip() {
  return (
    <section className="border-y border-white/[0.06] bg-[#0E0F12]">
      <div className="shell grid gap-4 py-5 text-sm text-zinc-300 sm:grid-cols-2 lg:grid-cols-4">
        <div className="inline-flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-4">
          <Star className="h-4 w-4 text-brand-lime" />
          5-star client experience
        </div>
        <div className="inline-flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-4">
          <ShieldCheck className="h-4 w-4 text-brand-lime" />
          Paint-safe installation standards
        </div>
        <div className="inline-flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-4">
          <Clock className="h-4 w-4 text-brand-lime" />
          Fast scheduling and delivery
        </div>
        <div className="inline-flex items-center gap-3 rounded-2xl border border-white/[0.08] bg-white/[0.03] px-4 py-4">
          <Dollar className="h-4 w-4 text-brand-lime" />
          Personal and fleet pricing
        </div>
      </div>
    </section>
  );
}
