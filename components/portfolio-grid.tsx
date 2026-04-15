"use client";

import { useMemo, useState } from "react";
import { portfolio } from "@/lib/site-data";

type Props = {
  preview?: boolean;
};

export function PortfolioGrid({ preview = false }: Props) {
  const [filter, setFilter] = useState("All");
  const items = preview ? portfolio.slice(0, 6) : portfolio;
  const filters = useMemo(() => ["All", ...new Set(items.map((item) => item.category))], [items]);

  const filtered =
    filter === "All" ? items : items.filter((item) => item.category === filter);

  return (
    <div className="mt-12">
      <div className="mb-8 flex flex-wrap gap-2">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={`rounded-full border px-4 py-2 text-sm font-medium ${
              filter === item
                ? "border-brand-lime/30 bg-brand-lime text-black"
                : "border-white/10 bg-white/5 text-zinc-300 hover:border-white/20 hover:bg-white/10"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filtered.map((item) => (
          <div key={item.title} className="group overflow-hidden rounded-[28px] border border-white/10 bg-white/5">
            <div className="relative h-72 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />
              <div className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/40 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                {item.category}
              </div>
            </div>
            <div className="p-5">
              <h4 className="text-lg font-semibold text-white">{item.title}</h4>
              <p className="mt-2 text-sm text-zinc-400">
                Premium film selection, detail-led prep, and edge-wrapped finishing.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
