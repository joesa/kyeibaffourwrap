import { processSteps } from "@/lib/site-data";
import { BadgeCheck, Car, LayersIcon, PaletteIcon, ShieldCheck } from "@/components/icons";
import { SectionHeading } from "@/components/section-heading";

function iconFor(name: string) {
  switch (name) {
    case "car":
      return <Car className="h-5 w-5" />;
    case "palette":
      return <PaletteIcon className="h-5 w-5" />;
    case "shield":
      return <ShieldCheck className="h-5 w-5" />;
    case "layers":
      return <LayersIcon className="h-5 w-5" />;
    default:
      return <BadgeCheck className="h-5 w-5" />;
  }
}

export function ProcessGridSection() {
  return (
    <section className="bg-[#0E1014] py-20 lg:py-28">
      <div className="shell">
        <SectionHeading
          eyebrow="Process"
          title="A clean, transparent install experience from consultation to pickup"
          description="Trust grows when customers know exactly what will happen, how their vehicle is handled, and why the final finish looks better."
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-5">
          {processSteps.map((step, index) => (
            <div key={step.title} className="rounded-[28px] border border-white/10 bg-white/5 p-6">
              <div className="mb-4 inline-flex rounded-2xl bg-brand-lime/15 p-3 text-brand-lime">
                {iconFor(step.icon)}
              </div>
              <div className="mb-2 text-sm font-semibold uppercase tracking-[0.22em] text-zinc-500">
                0{index + 1}
              </div>
              <h3 className="text-xl font-semibold text-white">{step.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
