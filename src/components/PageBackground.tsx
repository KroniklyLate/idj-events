import Image from "next/image";
import type { ReactNode } from "react";
import { SeasonHeroPhoto } from "@/components/SeasonHeroPhoto";

type PageBackgroundProps = {
  image: string;
  imageAlt: string;
  children: ReactNode;
};

export function PageBackground({ image, imageAlt, children }: PageBackgroundProps) {
  return (
    <div className="relative min-h-screen">
      {/* z-0 (not negative): solid body/html navy used to cover -z backgrounds */}
      <div className="hero-bg pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <Image
          src={image}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="hero-bg-zoom object-cover object-center"
        />
        <SeasonHeroPhoto alt={imageAlt} />
        <div className="hero-bg-season absolute inset-0" aria-hidden />
        <div className="absolute inset-0 bg-navy-950/55" aria-hidden />
      </div>
      <div className="relative z-10">{children}</div>
    </div>
  );
}
