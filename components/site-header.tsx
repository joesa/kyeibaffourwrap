"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems, site } from "@/lib/site-data";
import { Car, Close, Menu, Phone } from "@/components/icons";
import { PrimaryButton } from "@/components/buttons";

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/55 backdrop-blur-xl">
      <div className="shell flex items-center justify-between py-4">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-brand-lime">
            <Car className="h-5 w-5" />
          </div>
          <div>
            <div className="text-sm font-semibold tracking-[0.24em] text-zinc-300 uppercase">
              {site.shortName}
            </div>
            <div className="text-xs text-zinc-500">Wrap Studio</div>
          </div>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={`tel:${site.phoneHref}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-zinc-200 hover:border-white/20 hover:bg-white/10"
          >
            <Phone className="h-4 w-4" />
            {site.phoneDisplay}
          </a>
          <PrimaryButton href="/contact">Get a Quote</PrimaryButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((current) => !current)}
          className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 lg:hidden"
          aria-label="Toggle navigation"
        >
          {open ? <Close className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 bg-[#0D0E10] lg:hidden">
          <div className="shell flex flex-col gap-2 py-4">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl border border-white/5 bg-white/[0.03] px-4 py-3 text-sm text-zinc-200"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
