import { siteConfig } from "@/lib/site-data";

type CallForPriceProps = {
  className?: string;
};

/** Replaces a displayed price. Tapping it calls the business line. */
export function CallForPrice({ className = "" }: CallForPriceProps) {
  return (
    <a
      href={siteConfig.phoneHref}
      className={`transition hover:underline ${className}`.trim()}
      aria-label={`Call for price: ${siteConfig.phone}`}
    >
      Call for price
    </a>
  );
}
