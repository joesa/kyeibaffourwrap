import { Check } from "@/components/icons";
import { PrimaryButton, SecondaryButton } from "@/components/buttons";

export function FleetShowcase() {
  return (
    <section className="shell section-space">
      <div className="grid gap-6 lg:grid-cols-[0.92fr_1.08fr]">
        <div className="relative min-h-[320px] overflow-hidden rounded-[32px] border border-white/10 bg-[#131418]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(199,255,77,0.14),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(92,169,255,0.14),transparent_30%),linear-gradient(135deg,#111318,#0B0C0F)]" />
          <div className="absolute inset-0 soft-grid opacity-40" />
          <div className="relative flex h-full min-h-[320px] flex-col justify-between p-6 sm:p-8">
            <div>
              <div className="eyebrow">Fleet Preview</div>
              <h3 className="mt-4 max-w-md text-2xl font-semibold text-white sm:text-3xl">
                Consistent branding across vans, trucks, and service vehicles.
              </h3>
            </div>

            <div className="grid gap-4">
              {[
                {
                  title: "Service Van Wrap",
                  text: "High-visibility side branding",
                  style: "bg-[linear-gradient(135deg,#D9DDE3,#6B7280)]",
                  stripe: "bg-brand-lime/90",
                },
                {
                  title: "Multi-Vehicle Rollout",
                  text: "Consistent identity across fleet types",
                  style: "bg-[linear-gradient(135deg,#111827,#374151)]",
                  stripe: "bg-cyan-400/80",
                },
                {
                  title: "Brand-First Design",
                  text: "Built for visibility and professionalism",
                  style: "bg-[linear-gradient(135deg,#0F172A,#475569)]",
                  stripe: "bg-fuchsia-400/80",
                },
              ].map((item, index) => (
                <div
                  key={item.title}
                  className={`${index % 2 === 0 ? "ml-auto w-[88%]" : "w-[82%]"} rounded-[28px] border border-white/10 bg-white/5 p-4 backdrop-blur-sm`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`relative h-16 w-28 overflow-hidden rounded-2xl ${item.style}`}>
                      <div className={`absolute inset-y-3 left-0 right-0 ${item.stripe}`} />
                      <div className="absolute left-3 top-3 h-2 w-10 rounded-full bg-black/70" />
                      <div className="absolute bottom-2 left-4 h-4 w-4 rounded-full bg-black/70" />
                      <div className="absolute bottom-2 right-4 h-4 w-4 rounded-full bg-black/70" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{item.title}</div>
                      <div className="mt-1 text-xs text-zinc-400">{item.text}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="rounded-[32px] border border-white/10 bg-[#121316] p-8 sm:p-10">
          <p className="eyebrow">Commercial & Fleet</p>
          <h2 className="mt-5 text-3xl font-semibold tracking-tight text-white sm:text-5xl">
            Fleet branding that gets noticed in every parking lot and every job site.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-zinc-400">
            Turn service vans, delivery vehicles, and company trucks into moving brand
            assets with consistent, premium-quality wrap execution.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "Design-to-install workflow",
              "Single vehicle or multi-fleet rollouts",
              "Consistent branding across vehicle types",
              "Fast scheduling for growing businesses",
            ].map((item) => (
              <div
                key={item}
                className="inline-flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-zinc-300"
              >
                <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" />
                {item}
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href="/contact">Request Fleet Pricing</PrimaryButton>
            <SecondaryButton href="/portfolio">See Fleet Work</SecondaryButton>
          </div>
        </div>
      </div>
    </section>
  );
}
