"use client";

import { useState } from "react";
import { faqs } from "@/lib/site-data";
import { SectionHeading } from "@/components/section-heading";

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="shell section-space">
      <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr]">
        <SectionHeading
          eyebrow="FAQ"
          title="Common questions before customers commit"
          description="A strong FAQ removes friction around durability, paint safety, scheduling, and pricing expectations."
        />
        <div className="grid gap-4">
          {faqs.map((item, index) => {
            const open = openIndex === index;
            return (
              <div key={item.q} className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 text-left"
                  onClick={() => setOpenIndex(open ? null : index)}
                >
                  <span className="text-base font-semibold text-white sm:text-lg">
                    {item.q}
                  </span>
                  <span className={`text-zinc-400 ${open ? "rotate-180" : ""}`}>⌄</span>
                </button>
                <div className={`grid transition-all duration-300 ${open ? "mt-4 grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <div className="overflow-hidden text-sm leading-7 text-zinc-400">
                    {item.a}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
