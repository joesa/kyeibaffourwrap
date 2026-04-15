"use client";

import { useState } from "react";
import { finishes } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";

export function FinishSelectorSection() {
  const [active, setActive] = useState(0);
  const current = finishes[active];

  return (
    <section className="shell section-space">
      <SectionHeading
        eyebrow="Wrap Finishes"
        title="Help customers imagine the finish before they book"
        description="This selector gives the site a more premium shopping-like feel while making your film options easier to compare."
      />
      <div className="mt-12 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="relative overflow-hidden rounded-[32px] border border-white/10 bg-[#131418] p-6 sm:p-8">
          <div className={`absolute inset-0 bg-gradient-to-br ${current.swatch} opacity-70`} />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_30%),linear-gradient(to_bottom,rgba(0,0,0,0.1),rgba(0,0,0,0.68))]" />
          <div className="relative flex h-full min-h-[360px] flex-col justify-between">
            <div>
              <div className="inline-flex rounded-full border border-white/15 bg-black/25 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                Finish Preview
              </div>
              <h3 className="mt-5 text-3xl font-semibold text-white sm:text-4xl">
                {current.name}
              </h3>
              <p className="mt-3 max-w-xl text-base leading-7 text-zinc-100/85">
                {current.description}
              </p>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div className="text-sm text-white/80">
                Premium film options curated for luxury, daily-driver, and commercial
                projects.
              </div>
              <div className="hidden rounded-full border border-white/15 bg-black/25 px-4 py-2 text-sm text-white/90 backdrop-blur sm:block">
                Visual sample
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-3">
          {finishes.map((finish, index) => (
            <button
              key={finish.name}
              type="button"
              onClick={() => setActive(index)}
              className={`group flex items-center gap-4 rounded-[24px] border p-4 text-left ${
                active === index
                  ? "border-brand-lime/40 bg-brand-lime/10"
                  : "border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/[0.08]"
              }`}
            >
              <div className={`h-12 w-12 shrink-0 rounded-2xl bg-gradient-to-br ${finish.swatch}`} />
              <div className="flex-1">
                <div className="text-base font-semibold text-white">{finish.name}</div>
                <div className="mt-1 text-sm text-zinc-400">{finish.description}</div>
              </div>
              <div className={active === index ? "text-brand-lime" : "text-zinc-500 group-hover:text-zinc-300"}>
                →
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
