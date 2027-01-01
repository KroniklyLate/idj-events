"use client";

import Image from "next/image";
import { useSyncExternalStore } from "react";
import { resolveSeason, seasonHeroImage } from "@/lib/seasons";

type SeasonHeroPhotoProps = {
  alt: string;
};

function subscribe() {
  return () => {};
}

function clientHeroImage() {
  const season = resolveSeason(new Date(), window.location.search);
  return seasonHeroImage(season, "") || null;
}

export function SeasonHeroPhoto({ alt }: SeasonHeroPhotoProps) {
  const src = useSyncExternalStore(subscribe, clientHeroImage, () => null);

  if (!src) return null;

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes="100vw"
      className="object-cover object-center"
    />
  );
}
