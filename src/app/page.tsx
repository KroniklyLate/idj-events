import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/BrandLogo";
import { CTABanner } from "@/components/CTABanner";
import { PackageCard } from "@/components/PackageCard";
import { PageBackground } from "@/components/PageBackground";
import { PageHero } from "@/components/PageHero";
import { SectionHeading } from "@/components/SectionHeading";
import {
  commitmentPoints,
  createPageMetadata,
  heroImages,
  packages,
  reviewLinks,
  services,
  siteConfig,
  trustSignals,
} from "@/lib/site-data";

export const metadata: Metadata = createPageMetadata("home");

export default function HomePage() {
  const featuredPackages = packages.filter((pkg) =>
    ["starter", "take-the-leap", "till-the-end"].includes(pkg.slug),
  );

  return (
    <PageBackground
      image={heroImages.home.src}
      imageAlt={heroImages.home.alt}
    >
      <PageHero
        eyebrow="Lake Tahoe · Weddings · Celebrations"
        title={
          <>
            Tahoe&apos;s Premier Wedding DJ —
            <span className="mt-1 block">I&nbsp;DJ&nbsp;Events</span>
          </>
        }
        description="From intimate lakeside ceremonies to all-night dance parties, I DJ Events delivers professional DJ, MC, lighting, and ceremony sound tailored to your Tahoe wedding vision."
        tall
      >
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/packages"
            className="inline-flex items-center justify-center rounded-full bg-gold-500 px-8 py-3.5 text-sm font-semibold text-navy-950 transition hover:bg-gold-400"
          >
            View Packages
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center rounded-full border border-white/50 bg-white/15 px-8 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/25"
          >
            Request a Quote
          </Link>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-6">
          {[
            { label: "Service Area", value: siteConfig.serviceArea },
            { label: "Packages", value: "Call for price" },
            { label: "Travel", value: siteConfig.travelNote },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-panel-soft w-full px-5 py-4 sm:w-[calc((100%-3rem)/3)]"
            >
              <p className="text-xs font-semibold tracking-widest text-lake-700 uppercase">
                {stat.label}
              </p>
              <p className="mt-1 font-display text-lg font-semibold text-navy-900">
                {stat.value === "Call for price" ? (
                  <a href={siteConfig.phoneHref} className="transition hover:underline">
                    {stat.value}
                  </a>
                ) : (
                  stat.value
                )}
              </p>
            </div>
          ))}
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Do"
            title="Everything your celebration needs"
            description="DJ, MC, lighting, ceremony audio, officiant services, and karaoke — all coordinated with Tahoe venues in mind."
          />

          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {services.map((service) => (
              <article
                key={service.title}
                className="glass-panel w-full p-6 transition hover:-translate-y-0.5 sm:w-[calc(50%-0.75rem)] lg:w-[calc((100%-3rem)/3)]"
              >
                <span className="text-3xl" aria-hidden="true">
                  {service.icon}
                </span>
                <h3 className="mt-4 font-display text-xl font-semibold text-navy-900">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 sm:text-base">
                  {service.description}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link href="/services" className="link-on-image text-sm">
              Explore all services →
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Packages"
            title="Packages for every reception size"
            description="Six packages from Starter to Till The End — three highlights below. See the full lineup for hours, zones, lighting, and guest-count guidance."
          />

          <div className="mt-12 flex flex-wrap justify-center gap-8">
            {featuredPackages.map((pkg) => (
              <div
                key={pkg.slug}
                className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc((100%-4rem)/3)]"
              >
                <PackageCard pkg={pkg} />
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/packages"
              className="inline-flex items-center justify-center rounded-full bg-gold-500 px-8 py-3.5 text-sm font-semibold text-navy-950 transition hover:bg-gold-400"
            >
              See All Packages & Add-Ons
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow="Why I DJ Events"
                title="Built for Lake Tahoe weddings"
                description="Mountain venues, outdoor ceremonies, and unpredictable weather — we know Tahoe and we come prepared."
                centered={false}
              />
              <ul className="mt-8 space-y-4">
                {trustSignals.slice(0, 4).map((item) => (
                  <li key={item.title} className="text-on-image flex gap-3 text-white">
                    <span className="text-gold-300" aria-hidden="true">
                      ✦
                    </span>
                    <span>
                      <strong className="font-semibold">{item.title}.</strong>{" "}
                      {item.body}
                    </span>
                  </li>
                ))}
              </ul>
              <Link href="/about" className="link-on-image mt-8 inline-flex text-sm">
                Learn more about us →
              </Link>
            </div>

            <div className="glass-panel p-8 sm:p-10">
              <div className="mb-6 flex justify-center sm:justify-start">
                <BrandLogo size="sm" className="h-14 w-14" />
              </div>
              <p className="font-display text-2xl leading-snug font-medium text-navy-900 sm:text-3xl">
                One wedding per day. Outdoor-ready audio. Clear planning from inquiry to pack-out.
              </p>
              <p className="mt-6 text-sm leading-relaxed text-slate-700">
                We book Tahoe and Reno celebrations with licensed coverage in California and Nevada — one wedding per day, prepared for outdoor venues.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Commitment"
            title="What you can count on"
            description="Couple reviews will appear here once they are published on The Knot, WeddingWire, and Google. Until then, here is our promise for every wedding we book."
          />
          <div className="mt-12 flex flex-wrap justify-center gap-6">
            {commitmentPoints.map((item) => (
              <article
                key={item.title}
                className="glass-panel flex w-full flex-col p-6 sm:w-[calc(50%-0.75rem)] sm:p-8 md:w-[calc((100%-3rem)/3)]"
              >
                <h3 className="font-display text-xl font-semibold text-navy-900">
                  {item.title}
                </h3>
                <p className="mt-3 flex-1 text-base leading-relaxed text-slate-700">
                  {item.body}
                </p>
              </article>
            ))}
          </div>
          {reviewLinks.length > 0 && (
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              {reviewLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-panel-soft rounded-full px-4 py-2 text-sm font-medium text-slate-700 transition hover:text-navy-900"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      </section>


      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="glass-panel grid gap-8 p-6 sm:grid-cols-2 sm:p-8 lg:p-10">
            <div>
              <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                Nightlife &amp; karaoke
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-navy-900 sm:text-3xl">
                Clubs and karaoke book on Kronikly Late
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                Weddings stay on I DJ Events. For nightclubs, karaoke, residencies,
                and late-night sets, book on Kronikly Late — same DJ, clear path.
              </p>
              <Link
                href="/nightlife"
                className="mt-6 inline-flex rounded-full bg-navy-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-navy-800"
              >
                Book Nightlife
              </Link>
            </div>
            <div>
              <p className="text-xs font-semibold tracking-widest text-gold-600 uppercase">
                Weddings &amp; receptions
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-navy-900 sm:text-3xl">
                Tahoe packages — call for price
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-base">
                Ceremony sound, MC hosting, lighting, and reception energy —
                request a quote or browse packages for your date and venue.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex rounded-full bg-gold-500 px-6 py-3 text-sm font-semibold text-navy-950 transition hover:bg-gold-400"
                >
                  Request a Quote
                </Link>
                <Link
                  href="/packages"
                  className="inline-flex rounded-full border border-navy-900/20 bg-white/40 px-6 py-3 text-sm font-semibold text-navy-900 transition hover:bg-white/70"
                >
                  View Packages
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABanner />

    </PageBackground>
  );
}