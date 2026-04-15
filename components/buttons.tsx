import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";

type ButtonProps = {
  href?: string;
  children: ReactNode;
  className?: string;
};

export function PrimaryButton({
  href = "/contact",
  children,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-brand-lime/30 bg-brand-lime px-5 py-3 text-sm font-semibold text-black hover:-translate-y-0.5 hover:shadow-glow ${className}`}
    >
      {children}
      <ArrowRight className="h-4 w-4" />
    </Link>
  );
}

export function SecondaryButton({
  href = "/portfolio",
  children,
  className = "",
}: ButtonProps) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/10 ${className}`}
    >
      {children}
    </Link>
  );
}
