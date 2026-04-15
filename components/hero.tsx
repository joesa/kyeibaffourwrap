import { site, stats } from "@/lib/site-data";
import { PrimaryButton, SecondaryButton } from "@/components/buttons";
import { ShieldCheck, Sparkles } from "@/components/icons";
import { StatCard } from "@/components/stat-card";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-32 sm:pt-36 lg:pt-40">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(199,255,77,0.15),transparent_25%),radial-gradient(circle_at_top_right,rgba(92,169,255,0.14),transparent_25%)]" />
      <div className="absolute inset-0 opacity-50">
        <img
          src="https://images.unsplash.com/photo-1494905998402-395d579af36f?auto=format&fit=crop&w=1800&q=80"
          alt="Wrapped sports car"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(10,10,11,0.65),rgba(10,10,11,0.8),rgba(10,10,11,1))]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_center,transparent,rgba(10,10,11,0.75)_60%)]" />
      </div>

      <div className="shell relative grid gap-12 pb-16 lg:grid-cols-[1.08fr_0.92fr] lg:pb-24">
        <div className="max-w-4xl pt-8 lg:pt-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-zinc-200 backdrop-blur-sm">
            <Sparkles className="h-4 w-4 text-brand-lime" />
            Premium car wrapping studio
          </div>
          <h1 className="mt-6 max-w-5xl text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            Custom car wraps that make every arrival feel unforgettable.
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-zinc-300 sm:text-lg">
            {site.tagline} Built for enthusiasts, daily drivers, and businesses that care about finish quality.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <PrimaryButton href="/contact">Get a Free Quote</PrimaryButton>
            <SecondaryButton href="/portfolio">View Our Work</SecondaryButton>
          </div>

          <div className="mt-10 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => (
              <StatCard key={item.label} {...item} />
            ))}
          </div>
        </div>

        <div className="lg:pt-8">
          <div className="overflow-hidden rounded-[32px] border border-white/10 bg-black/35 shadow-deep backdrop-blur">
            <div className="relative h-[260px] sm:h-[320px]">
              <img
                src="https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1400&q=80"
                alt="Premium wrapped car detail"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex flex-wrap gap-2">
                {["Certified Installers", "Premium Films", "Fast Turnaround", "Warranty Support"].map(
                  (pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-white/10 bg-black/40 px-3 py-1.5 text-xs font-medium text-white backdrop-blur"
                    >
                      {pill}
                    </span>
                  ),
                )}
              </div>
            </div>

            <div className="grid gap-4 p-6 sm:grid-cols-2">
              <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                <div className="mb-3 inline-flex rounded-2xl bg-brand-lime/15 p-3 text-brand-lime">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div className="text-lg font-semibold text-white">Paint-safe process</div>
                <p className="mt-2 text-sm leading-7 text-zinc-400">
                  Clean prep, detail-focused edges, and premium installation standards.
                </p>
              </div>
              <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                <div className="mb-3 inline-flex rounded-2xl bg-brand-lime/15 p-3 text-brand-lime">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div className="text-lg font-semibold text-white">Quote in 24 hours</div>
                <p className="mt-2 text-sm leading-7 text-zinc-400">
                  Send photos and specs for a quick recommendation and pricing range.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
