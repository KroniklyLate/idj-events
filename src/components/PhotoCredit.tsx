"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { seasonPageFromPath, seasonPhoto } from "@/lib/season-photos";
import { resolveSeason, type SeasonId } from "@/lib/seasons";

function subscribe() {
  return () => {};
}

function clientSeason(): SeasonId {
  return resolveSeason(new Date(), window.location.search);
}

export function PhotoCredit() {
  const pathname = usePathname();
  const season = useSyncExternalStore(subscribe, clientSeason, () => null);
  const page = seasonPageFromPath(pathname || "/");
  const photo = season ? seasonPhoto(season, page) : null;

  return (
    <p className="mt-3 text-xs text-white/70">
      Background photo
      {photo ? (
        <>
          {": "}
          <a
            href={photo.sourceUrl}
            className="underline decoration-white/40 underline-offset-2 hover:text-white"
            rel="noreferrer"
            target="_blank"
          >
            {photo.photographer}
          </a>
          {` · ${photo.license}`}
        </>
      ) : null}
      {" · "}
      <Link href="/photo-credits" className="underline decoration-white/40 underline-offset-2 hover:text-white">
        All photo credits
      </Link>
    </p>
  );
}
