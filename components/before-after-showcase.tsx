"use client";

import { useState } from "react";

export function BeforeAfterShowcase() {
  const [position, setPosition] = useState(58);

  return (
    <section className="shell pb-20 lg:pb-28">
      <div className="overflow-hidden rounded-[32px] border border-white/10 bg-[#101114] p-4 sm:p-6">
        <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-brand-lime">
              Transformation Preview
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-white sm:text-3xl">
              See the difference a premium wrap makes
            </h3>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-zinc-300">
            Slide to compare
          </div>
        </div>

        <div className="relative h-[340px] overflow-hidden rounded-[24px] sm:h-[520px]">
          <img
            src="https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80"
            alt="Before wrap"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-y-0 left-0 overflow-hidden" style={{ width: `${position}%` }}>
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80"
              alt="After wrap"
              className="h-full w-[100vw] max-w-none object-cover"
            />
          </div>

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
          <div
            className="absolute inset-y-0 z-10 flex -translate-x-1/2 items-center"
            style={{ left: `${position}%` }}
          >
            <div className="h-full w-px bg-white/80" />
            <div className="absolute left-1/2 flex h-12 w-12 -translate-x-1/2 items-center justify-center rounded-full border border-white/30 bg-black/55 text-white backdrop-blur">
              ↔
            </div>
          </div>

          <div className="absolute bottom-4 left-4 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-sm font-medium text-white backdrop-blur">
            Before
          </div>
          <div className="absolute bottom-4 right-4 rounded-full border border-white/15 bg-black/50 px-4 py-2 text-sm font-medium text-white backdrop-blur">
            After
          </div>
        </div>

        <input
          aria-label="Before and after comparison"
          type="range"
          min="0"
          max="100"
          value={position}
          onChange={(event) => setPosition(Number(event.target.value))}
          className="mt-5 h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 accent-brand-lime"
        />
      </div>
    </section>
  );
}
