import Link from "next/link";
import type { Package } from "@/lib/site-data";
import { CallForPrice } from "@/components/CallForPrice";

type PackageCardProps = {
  pkg: Package;
  compact?: boolean;
};

export function PackageCard({ pkg, compact = false }: PackageCardProps) {
  return (
    <article
      className={`glass-panel relative flex h-full flex-col transition hover:-translate-y-1 ${
        compact ? "p-6" : "p-6 sm:p-8"
      } ${
        pkg.highlight ? "ring-2 ring-gold-400/60" : ""
      }`}
    >
      {pkg.highlight && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gold-500 px-4 py-1 text-xs font-bold tracking-wide text-navy-950 uppercase">
          Most Popular
        </span>
      )}

      <div className="mb-6">
        <h3 className="font-display text-xl font-semibold text-navy-900 sm:text-2xl">
          {pkg.name}
        </h3>
        <p className="mt-2 font-display text-3xl font-bold text-lake-on-dark">
          <CallForPrice />
        </p>
        <p className="mt-2 text-base font-medium text-slate-600">
          {pkg.hours} · {pkg.zones}
        </p>
      </div>

      <ul className="flex-1 space-y-3 text-base">
        {pkg.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-slate-700">
            <span className="mt-1 shrink-0 text-gold-on-dark" aria-hidden="true">
              ✦
            </span>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Link
        href={`/contact?package=${pkg.slug}`}
        className={`btn mt-8 w-full ${
          pkg.highlight ? "btn-primary" : "btn-navy"
        }`}
      >
        Request This Package
      </Link>
    </article>
  );
}
