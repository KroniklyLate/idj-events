import type { Metadata } from "next";
import { PageBackground } from "@/components/PageBackground";
import { PageHero } from "@/components/PageHero";
import { seasonPages, seasonPhotos } from "@/lib/season-photos";
import type { SeasonId } from "@/lib/seasons";
import { siteConfig } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Photo credits",
  description:
    "Photographers and licenses for the Lake Tahoe background photos on I DJ Events.",
  alternates: { canonical: `${siteConfig.siteUrl}/photo-credits` },
};

const seasons: SeasonId[] = ["winter", "spring", "summer", "fall"];

export default function PhotoCreditsPage() {
  return (
    <PageBackground page="about">
      <PageHero
        eyebrow="Credits"
        title="Lake Tahoe photo credits"
        description="Every background photo is a real Lake Tahoe photograph. Credits and licenses are listed by season and page."
      />
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
          {seasons.map((season) => (
            <div key={season} className="glass-panel p-6 sm:p-8">
              <h2 className="font-display text-2xl font-semibold capitalize text-navy-900">
                {season}
              </h2>
              <ul className="mt-4 space-y-3">
                {seasonPages.map((page) => {
                  const photo = seasonPhotos[season][page];
                  return (
                    <li key={`${season}-${page}`} className="text-base text-slate-700">
                      <span className="font-semibold capitalize text-navy-900">{page}</span>
                      {": "}
                      <a
                        href={photo.sourceUrl}
                        className="underline decoration-gold-400/50 underline-offset-2"
                        rel="noreferrer"
                        target="_blank"
                      >
                        {photo.photographer}
                      </a>
                      {` · ${photo.license} · ${photo.place}`}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </PageBackground>
  );
}
