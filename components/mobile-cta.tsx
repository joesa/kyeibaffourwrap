import Link from "next/link";
import { site } from "@/lib/site-data";
import { ArrowRight, MapPin, Phone } from "@/components/icons";

export function MobileCta() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-black/85 p-3 backdrop-blur lg:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href={`tel:${site.phoneHref}`}
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm font-medium text-white"
        >
          <Phone className="h-4 w-4" />
          Call
        </a>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-2xl bg-brand-lime px-3 py-3 text-sm font-semibold text-black"
        >
          <ArrowRight className="h-4 w-4" />
          Quote
        </Link>
        <Link
          href="/contact"
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-3 text-sm font-medium text-white"
        >
          <MapPin className="h-4 w-4" />
          Visit
        </Link>
      </div>
    </div>
  );
}
