import Link from "next/link";
import { navItems, services, site } from "@/lib/site-data";
import { Building, Car, MapPin, PaintIcon, Phone } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="shell grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/5 text-brand-lime">
              <PaintIcon className="h-5 w-5" />
            </div>
            <div>
              <div className="text-sm font-semibold tracking-[0.24em] uppercase text-zinc-300">
                {site.shortName}
              </div>
              <div className="text-xs text-zinc-500">Wrap Studio</div>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-7 text-zinc-400">{site.tagline}</p>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300">
            Navigation
          </div>
          <div className="mt-4 flex flex-col gap-3 text-sm text-zinc-400">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className="hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300">
            Services
          </div>
          <div className="mt-4 flex flex-col gap-3 text-sm text-zinc-400">
            {services.map((item) => (
              <span key={item.title}>{item.title}</span>
            ))}
          </div>
        </div>

        <div>
          <div className="text-sm font-semibold uppercase tracking-[0.2em] text-zinc-300">
            Visit
          </div>
          <div className="mt-4 space-y-3 text-sm text-zinc-400">
            <div className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" />
              <span>{site.address}</span>
            </div>
            <div className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" />
              <span>{site.phoneDisplay}</span>
            </div>
            <div className="flex items-start gap-3">
              <Building className="mt-0.5 h-4 w-4 shrink-0 text-brand-lime" />
              <span>{site.hours}</span>
            </div>
            <div className="inline-flex items-center gap-2 text-zinc-300">
              <Car className="h-4 w-4 text-brand-lime" />
              Indoor installation bay
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
