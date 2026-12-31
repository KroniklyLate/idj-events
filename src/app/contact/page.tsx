import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { BrandLogo } from "@/components/BrandLogo";
import { ContactForm } from "@/components/ContactForm";
import { PageBackground } from "@/components/PageBackground";
import { PageHero } from "@/components/PageHero";
import { createPageMetadata, heroImages, siteConfig } from "@/lib/site-data";

export const metadata: Metadata = createPageMetadata("contact");

function ContactFormFallback() {
  return (
    <div className="glass-panel p-8 text-center text-base text-slate-600">
      Loading form...
    </div>
  );
}

export default function ContactPage() {
  return (
    <PageBackground
      image={heroImages.contact.src}
      imageAlt={heroImages.contact.alt}
    >
      <PageHero
        eyebrow="Contact"
        title="Let's plan your celebration"
        description="Share your wedding details and we'll respond with availability, recommendations, and next steps."
      />

      <section className="py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-2">
            <BrandLogo size="md" className="mb-6 drop-shadow-lg" />
            <h2 className="text-on-image font-display text-2xl font-semibold">
              Reach us directly
            </h2>
            <p className="text-on-image mt-3 text-base text-white">
              Prefer to talk? Call or email — we&apos;re here to help you find
              the right package for your Tahoe wedding.
            </p>

            <div className="mt-8 space-y-6">
              <div className="glass-panel p-5">
                <p className="text-xs font-semibold tracking-widest text-gold-on-dark uppercase">
                  Phone
                </p>
                <a
                  href={siteConfig.phoneHref}
                  className="mt-2 inline-flex min-h-11 items-center font-display text-xl font-semibold text-navy-900 hover:text-lake-on-dark"
                >
                  {siteConfig.phone}
                </a>
              </div>

              <div className="glass-panel p-5">
                <p className="text-xs font-semibold tracking-widest text-gold-on-dark uppercase">
                  Email
                </p>
                <a
                  href={siteConfig.emailHref}
                  className="mt-2 inline-flex min-h-11 items-center font-display text-xl font-semibold text-navy-900 hover:text-lake-on-dark"
                >
                  {siteConfig.email}
                </a>
              </div>

              <div className="glass-panel p-5">
                <p className="text-xs font-semibold tracking-widest text-gold-on-dark uppercase">
                  Service Area
                </p>
                <p className="mt-2 text-base text-navy-900">{siteConfig.serviceArea}</p>
                <p className="mt-1 text-base text-slate-600">{siteConfig.travelNote}</p>
              </div>

              <div className="glass-panel p-5">
                <p className="text-xs font-semibold tracking-widest text-gold-on-dark uppercase">
                  Nightlife &amp; karaoke
                </p>
                <p className="mt-2 text-base leading-relaxed text-slate-700">
                  Club, karaoke, and late-night inquiries book through{" "}
                  {siteConfig.nightlifeName} — not this wedding form.
                </p>
                <Link
                  href="/nightlife"
                  className="mt-3 inline-flex min-h-11 items-center text-base font-semibold text-navy-900 underline underline-offset-2 hover:text-lake-on-dark"
                >
                  Book nightlife on Kronikly Late →
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <Suspense fallback={<ContactFormFallback />}>
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </PageBackground>
  );
}