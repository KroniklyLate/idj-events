"use client";

import type { ReactNode } from "react";
import { useSyncExternalStore } from "react";
import { seasonPhoto, type SeasonPage } from "@/lib/season-photos";
import { resolveSeason, type SeasonId } from "@/lib/seasons";

type PageBackgroundProps = {
  page: SeasonPage;
  children: ReactNode;
};

function subscribe() {
  return () => {};
}

function clientSeason(): SeasonId {
  return resolveSeason(new Date(), window.location.search);
}

export function PageBackground({ page, children }: PageBackgroundProps) {
  const season = useSyncExternalStore(subscribe, clientSeason, () => "winter" as const);
  const photo = seasonPhoto(season, page);

  return (
    <div className="relative min-h-screen">
      {/* z-0 (not negative): solid body/html navy used to cover -z backgrounds */}
      <div
        className="hero-bg pointer-events-none fixed inset-0 z-0 overflow-hidden"
        data-page={page}
      >
        <div
          className="hero-bg-photo hero-bg-zoom absolute inset-0"
          data-page={page}
          role="img"
          aria-label={photo.alt}
        />
        <div className="hero-bg-season absolute inset-0" aria-hidden />
        <div className="absolute inset-0 bg-navy-950/55" aria-hidden />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
